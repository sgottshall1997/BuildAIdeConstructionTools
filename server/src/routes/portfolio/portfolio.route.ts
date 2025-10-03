import { exportPortfolioHandler } from '../../controllers/portfolio/portfolio.controller.js';
import express from 'express';

const portfolioRoute = express.Router();

portfolioRoute.post('/export-portfolio', exportPortfolioHandler);


export { portfolioRoute };