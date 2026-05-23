import mongoose, { Schema } from 'mongoose';

const userSchema = new Schema({
  email:             { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash:      { type: String },
  name:              { type: String, required: true },
  role:              { type: String, enum: ['user', 'admin'], default: 'user' },
  refreshTokenHash:  { type: String },           // bcrypt hash only
  loginAttempts:     { type: Number, default: 0 },
  lockUntil:         { type: Date },
  isDeleted:         { type: Boolean, default: false },
  deletedAt:         { type: Date },
}, { timestamps: true });

// Never return sensitive fields to the client
userSchema.methods.toJSON = function() {
  const obj = this.toObject();
  delete obj.passwordHash;
  delete obj.refreshTokenHash;
  delete obj.loginAttempts;
  delete obj.lockUntil;
  return obj;
};

export const User = mongoose.model('User', userSchema);


