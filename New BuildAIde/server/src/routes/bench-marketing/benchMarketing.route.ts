import { analyzeEstimateHandler, getBenchMarketingCostsHandler } from '../../controllers/bench-marketing/benchMarketing.controller.js';
import express from 'express';

const benchMarketingRoute = express.Router();

benchMarketingRoute.post('/get-benchmark-costs', getBenchMarketingCostsHandler);
benchMarketingRoute.post('/analyze-estimate',analyzeEstimateHandler);

export { benchMarketingRoute };