import mongoose, { Schema } from 'mongoose';

const citationSchema = new Schema({
  chunkId:    Schema.Types.ObjectId,
  docId:      Schema.Types.ObjectId,
  docName:    String,
  pageNumber: Number,
  chunkText:  String,
  confidence: Number,
}, { _id: false });

const messageSchema = new Schema({
  role:      { type: String, enum: ['user', 'assistant'], required: true },
  content:   { type: String, required: true },
  citations: [citationSchema],
  timestamp: { type: Date, default: Date.now },
}, { _id: false });

const chatSessionSchema = new Schema({
  userId:    { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  docIds:    [{ type: Schema.Types.ObjectId, ref: 'Document' }],
  title:     { type: String },
  messages:  [messageSchema],
  isDeleted: { type: Boolean, default: false },
}, { timestamps: true });

export const ChatSession = mongoose.model('ChatSession', chatSessionSchema);


