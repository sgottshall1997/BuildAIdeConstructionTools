import { getPastProjectHandler } from '../../controllers/projects/projects.controller.js';
import express from 'express';

const projectsRoute = express.Router();

projectsRoute.post('/similar-past-projects', getPastProjectHandler);

export { projectsRoute };