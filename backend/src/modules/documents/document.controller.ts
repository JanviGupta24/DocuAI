import { Request, Response } from 'express';
import { documentService } from './document.service';
import { successResponse, errorResponse } from '../../utils/response';
import { logger } from '../../utils/logger';

export const documentController = {
  async upload(req: Request, res: Response) {
    try {
      const files = req.files as Express.Multer.File[];
      if (!files || files.length === 0) {
        return res.status(400).json(errorResponse('NO_FILES', 'No files uploaded'));
      }

      const userId = req.user!._id;
      const documents = await Promise.all(
        files.map(file => documentService.createDocument(userId, file))
      );

      res.status(201).json(successResponse(documents));
    } catch (err) {
      logger.error('Document upload controller error', { error: err });
      res.status(500).json(errorResponse('UPLOAD_FAILED', 'Failed to upload documents'));
    }
  },

  async list(req: Request, res: Response) {
    try {
      const userId = req.user!._id;
      const documents = await documentService.listUserDocuments(userId);
      res.json(successResponse(documents));
    } catch (err) {
      res.status(500).json(errorResponse('FETCH_FAILED', 'Failed to fetch documents'));
    }
  },

  async getOne(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const userId = req.user!._id;
      const document = await documentService.getDocument(id as string, userId);
      if (!document) {
        return res.status(404).json(errorResponse('NOT_FOUND', 'Document not found'));
      }
      res.json(successResponse(document));
    } catch (err) {
      res.status(500).json(errorResponse('FETCH_FAILED', 'Failed to fetch document'));
    }
  },

  async remove(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const userId = req.user!._id;
      const document = await documentService.deleteDocument(id as string, userId);
      if (!document) {
        return res.status(404).json(errorResponse('NOT_FOUND', 'Document not found'));
      }
      res.json(successResponse({ message: 'Document deleted' }));
    } catch (err) {
      res.status(500).json(errorResponse('DELETE_FAILED', 'Failed to delete document'));
    }
  },
};
