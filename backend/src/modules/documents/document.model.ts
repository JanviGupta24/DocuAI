import mongoose, { Schema } from 'mongoose';

const documentSchema = new Schema({
  userId:          { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  filename:        { type: String, required: true },   // sanitized system filename
  originalName:    { type: String, required: true },   // display only
  s3Key:           { type: String },
  localPath:       { type: String },
  mimeType:        { type: String, required: true },
  fileSize:        { type: Number, required: true },
  status:          { type: String, enum: ['uploaded','processing','ready','failed'], default: 'uploaded' },
  chunkCount:      { type: Number, default: 0 },
  faissIndexPath:  { type: String },
  isDeleted:       { type: Boolean, default: false },
  deletedAt:       { type: Date },
}, { timestamps: true });

documentSchema.index({ userId: 1, isDeleted: 1 });

export const Document = mongoose.model('Document', documentSchema);


