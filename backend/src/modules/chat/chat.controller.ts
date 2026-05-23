import { Request, Response } from 'express';
import { chatService } from './chat.service';
import { successResponse, errorResponse } from '../../utils/response';
import { logger } from '../../utils/logger';

export const chatController = {
  async create(req: Request, res: Response) {
    try {
      const { docIds, title } = req.body;
      const userId = req.user!._id;
      const session = await chatService.createSession(userId, docIds, title);
      res.status(201).json(successResponse(session));
    } catch (err) {
      res.status(500).json(errorResponse('CREATE_FAILED', 'Failed to create chat session'));
    }
  },

  async query(req: Request, res: Response) {
    try {
      const { sessionId, query } = req.body;
      const userId = req.user!._id;
      const result = await chatService.query(sessionId, userId, query);
      res.json(successResponse(result));
    } catch (err: any) {
      logger.error('Chat query controller error', { error: err });
      const status = err.status || 500;
      res.status(status).json(errorResponse('QUERY_FAILED', err.message || 'Failed to query'));
    }
  },

  async list(req: Request, res: Response) {
    try {
      const userId = req.user!._id;
      const sessions = await chatService.listSessions(userId);
      res.json(successResponse(sessions));
    } catch (err) {
      res.status(500).json(errorResponse('FETCH_FAILED', 'Failed to fetch sessions'));
    }
  },

  async getOne(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const userId = req.user!._id;
      const session = await chatService.getSession(id as string, userId);
      if (!session) {
        return res.status(404).json(errorResponse('NOT_FOUND', 'Session not found'));
      }
      res.json(successResponse(session));
    } catch (err) {
      res.status(500).json(errorResponse('FETCH_FAILED', 'Failed to fetch session'));
    }
  },
};
