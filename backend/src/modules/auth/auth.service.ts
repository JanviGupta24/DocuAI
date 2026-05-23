import bcrypt from 'bcryptjs';
import { User } from '../users/user.model';
import { signAccess, signRefresh, verifyRefresh } from '../../utils/jwt';

const MAX_ATTEMPTS = 5;
const LOCK_MS = 15 * 60 * 1000;

export async function registerUser(email: string, password: string, name: string) {
  const existing = await User.findOne({ email });
  if (existing) {
    throw Object.assign(new Error('Registration failed'), { code: 'CONFLICT', status: 409 });
  }
  const passwordHash = await bcrypt.hash(password, 12);
  return User.create({ email, passwordHash, name });
}

export async function loginUser(email: string, password: string) {
  const user = await User.findOne({ email, isDeleted: false });

  if (user?.lockUntil && user.lockUntil > new Date()) {
    throw Object.assign(new Error('Account temporarily locked. Try again later.'), { code: 'ACCOUNT_LOCKED', status: 403 });
  }

  const isValid = user?.passwordHash && await bcrypt.compare(password, user.passwordHash);

  if (!isValid) {
    if (user) {
      const attempts = (user.loginAttempts || 0) + 1;
      const update: any = { loginAttempts: attempts };
      if (attempts >= MAX_ATTEMPTS) {
        update.lockUntil = new Date(Date.now() + LOCK_MS);
        update.loginAttempts = 0;
      }
      await User.updateOne({ _id: user._id }, update);
    }
    throw Object.assign(new Error('Invalid credentials'), { code: 'INVALID_CREDENTIALS', status: 401 });
  }

  await User.updateOne({ _id: user!._id }, { loginAttempts: 0, $unset: { lockUntil: '' } });

  const accessToken = signAccess(user!._id.toString());
  const refreshToken = signRefresh(user!._id.toString());
  const refreshTokenHash = await bcrypt.hash(refreshToken, 10);
  await User.updateOne({ _id: user!._id }, { refreshTokenHash });

  return { user, accessToken, refreshToken };
}

export async function rotateRefreshToken(oldToken: string) {
  let payload: any;
  try {
    payload = verifyRefresh(oldToken);
  } catch {
    throw Object.assign(new Error('Invalid refresh token'), { code: 'REFRESH_TOKEN_INVALID', status: 401 });
  }

  const user = await User.findById(payload.sub);

  if (!user?.refreshTokenHash) {
    if (user) await User.updateOne({ _id: user._id }, { $unset: { refreshTokenHash: '' } });
    throw Object.assign(new Error('Refresh token reuse detected — all sessions revoked'), { code: 'REFRESH_TOKEN_INVALID', status: 401 });
  }

  const isValid = await bcrypt.compare(oldToken, user.refreshTokenHash);
  if (!isValid) {
    await User.updateOne({ _id: user._id }, { $unset: { refreshTokenHash: '' } });
    throw Object.assign(new Error('Invalid refresh token'), { code: 'REFRESH_TOKEN_INVALID', status: 401 });
  }

  const newAccessToken = signAccess(user._id.toString());
  const newRefreshToken = signRefresh(user._id.toString());
  const newHash = await bcrypt.hash(newRefreshToken, 10);
  await User.updateOne({ _id: user._id }, { refreshTokenHash: newHash });

  return { accessToken: newAccessToken, refreshToken: newRefreshToken };
}

export async function logoutUser(userId: string) {
  await User.updateOne({ _id: userId }, { $unset: { refreshTokenHash: '' } });
}
