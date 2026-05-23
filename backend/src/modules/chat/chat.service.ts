import { ChatSession } from './chatSession.model';
import { mlService } from '../../services/mlService';
import { logger } from '../../utils/logger';

export const chatService = {
  async createSession(userId: string, docIds: string[], title?: string) {
    return ChatSession.create({
      userId,
      docIds,
      title: title || 'New Chat',
      messages: [],
    });
  },

  async addMessage(sessionId: string, userId: string, role: 'user' | 'assistant', content: string, citations?: any[]) {
    return ChatSession.findOneAndUpdate(
      { _id: sessionId, userId },
      {
        $push: {
          messages: {
            role,
            content,
            citations,
            timestamp: new Date(),
          },
        },
      },
      { new: true }
    );
  },

  async query(sessionId: string, userId: string, query: string) {
    const session = await ChatSession.findOne({ _id: sessionId, userId });
    if (!session) {
      throw Object.assign(new Error('Session not found'), { status: 404 });
    }

    // 1. Save user message
    await this.addMessage(sessionId, userId, 'user', query);

    // 2. Call ML service
    const mlResponse = await mlService.query(session.docIds.map(id => id.toString()), query, sessionId);

    // 3. Save assistant message
    const updatedSession = await this.addMessage(
      sessionId,
      userId,
      'assistant',
      mlResponse.answer,
      mlResponse.citations
    );

    return {
      answer: mlResponse.answer,
      citations: mlResponse.citations,
      session: updatedSession,
    };
  },

  async listSessions(userId: string) {
    return ChatSession.find({ userId, isDeleted: false }).sort({ updatedAt: -1 });
  },

  async getSession(sessionId: string, userId: string) {
    return ChatSession.findOne({ _id: sessionId, userId, isDeleted: false });
  },
};
