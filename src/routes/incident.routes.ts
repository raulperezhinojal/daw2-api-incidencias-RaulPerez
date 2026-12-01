import { Router } from 'express';
import {
  getIncident,
  listIncidents,
} from '../controllers/incident.controller.js';

export const incidentRouter = Router();

incidentRouter.get('/', listIncidents);
incidentRouter.get('/:id', getIncident);
