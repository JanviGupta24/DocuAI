import { Document } from './document.model';
import { mlService } from '../../services/mlService';
import { logger } from '../../utils/logger';
import path from 'path';

export const documentService = {
  async createDocument(userId: string, file: Express.Multer.File) {
    const document = await Document.create({
      userId,
      filename: file.filename,
      originalName: file.originalname,
      localPath: file.path,
      mimeType: file.mimetype,
      fileSize: file.size,
      status: 'uploaded',
    });

    // Start processing in background (or you could await it depending on UX)
    this.processDocument(document._id.toString(), file.path).catch(err => {
      logger.error('Background processing failed', { docId: document._id, error: err });
    });

    return document;
  },

  async processDocument(docId: string, filePath: string) {
    await Document.updateOne({ _id: docId }, { status: 'processing' });
    try {
      const absolutePath = path.resolve(filePath);
      const result = await mlService.processDocument(docId, absolutePath);
      await Document.updateOne({ _id: docId }, {
        status: 'ready',
        chunkCount: result.chunk_count,
        faissIndexPath: result.index_path,
      });
    } catch (err) {
      await Document.updateOne({ _id: docId }, { status: 'failed' });
      throw err;
    }
  },

  async listUserDocuments(userId: string) {
    return Document.find({ userId, isDeleted: false }).sort({ createdAt: -1 });
  },

  async getDocument(docId: string, userId: string) {
    return Document.findOne({ _id: docId, userId, isDeleted: false });
  },

  async deleteDocument(docId: string, userId: string) {
    return Document.findOneAndUpdate(
      { _id: docId, userId },
      { isDeleted: true, deletedAt: new Date() },
      { new: true }
    );
  },
};
