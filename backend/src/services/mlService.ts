import axios from 'axios';
import { env } from '../config/env';
import { logger } from '../utils/logger';

const mlClient = axios.create({
  baseURL: env.ML_SERVICE_URL,
  headers: {
    'x-api-key': env.ML_SERVICE_API_KEY,
  },
});

export const mlService = {
  async health() {
    try {
      const { data } = await mlClient.get('/health');
      return data;
    } catch (err) {
      logger.error('ML Service health check failed', { error: err });
      throw err;
    }
  },

  async processDocument(docId: string, filePath: string) {
    try {
      const { data } = await mlClient.post('/process', null, {
        params: { doc_id: docId, file_path: filePath },
      });
      return data;
    } catch (err) {
      logger.error('ML Service document processing failed', { docId, error: err });
      throw err;
    }
  },

  async query(docIds: string[], query: string, sessionId?: string) {
    try {
      const { data } = await mlClient.post('/query', {
        doc_ids: docIds,
        query,
        session_id: sessionId,
      });
      return data;
    } catch (err) {
      logger.error('ML Service query failed', { docIds, query, error: err });
      throw err;
    }
  },
};
