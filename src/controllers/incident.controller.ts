import type { NextFunction, Request, Response } from 'express';
import { AppError } from '../middlewares/app-error.js';
import { incidentService } from '../services/incident.service.js';

export const listIncidents = (_request: Request, response: Response): void => {
  response.status(200).json({
    data: incidentService.list(),
  });
};

