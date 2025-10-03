import { getFeedbackStatsHandler, submitFeedbackHandler } from '../../controllers/feedback/feedback.controller.js';
import express from 'express';

const feedbackRoute = express.Router();

feedbackRoute.post('/feedback', submitFeedbackHandler);
feedbackRoute.get('/feedback-stats', getFeedbackStatsHandler);

export { feedbackRoute };