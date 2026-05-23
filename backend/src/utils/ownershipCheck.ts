import { Model, Types } from 'mongoose';

export async function assertOwnership<T>(
  ModelClass: Model<T>,
  resourceId: string,
  userId: string
): Promise<T> {
  const doc = await ModelClass.findOne({
    _id: new Types.ObjectId(resourceId),
    userId: new Types.ObjectId(userId),
    isDeleted: { $ne: true },
  } as any);
  if (!doc) {
    // Always 404, never 403 — never confirm the resource exists to wrong user
    const err: any = new Error('Resource not found');
    err.statusCode = 404;
    err.code = 'NOT_FOUND';
    throw err;
  }
  return doc;
}


