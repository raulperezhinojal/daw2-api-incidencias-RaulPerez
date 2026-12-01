import { Router } from 'express';
import {
  createIncident,
  getIncident,
  listIncidents,
} from '../controllers/incident.controller.js';

export const incidentRouter = Router();

incidentRouter.get('/', listIncidents);
incidentRouter.get('/:id', getIncident);
incidentRouter.post('/', createIncident);
