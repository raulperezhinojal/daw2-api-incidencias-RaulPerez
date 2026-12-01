import type { NextFunction, Request, Response } from 'express';
import { AppError } from '../middlewares/app-error.js';
import type {
  CreateIncidentInput,
  Priority,
} from '../interfaces/incident.interface.js';
import { incidentService } from '../services/incident.service.js';

const isPriority = (value: unknown): value is Priority =>
  value === 'low' || value === 'high';

export const listIncidents = (_request: Request, response: Response): void => {
  response.status(200).json({
    data: incidentService.list(),
  });
};

export const getIncident = (
  request: Request,
  response: Response,
  next: NextFunction
): void => {
  try {
    const id = Number(request.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      throw new AppError('El ID debe ser un entero positivo', 400);
    }

    response.status(200).json({
      data: incidentService.getById(id),
    });
  } catch (error) {
    next(error);
  }
};

export const createIncident = (
  request: Request,
  response: Response,
  next: NextFunction
): void => {
  try {
    const body: unknown = request.body;

    if (typeof body !== 'object' || body === null || Array.isArray(body)) {
      throw new AppError('El cuerpo debe ser un objeto JSON', 400);
    }

    const candidate = body as Record<string, unknown>;

    if (
      typeof candidate.title !== 'string' ||
      candidate.title.trim() === '' ||
      !isPriority(candidate.priority)
    ) {
      throw new AppError('title y priority no tienen valores válidos', 400);
    }

    const input: CreateIncidentInput = {
      title: candidate.title.trim(),
      priority: candidate.priority,
    };

    response.status(201).json({
      data: incidentService.create(input),
    });
  } catch (error) {
    next(error);
  }
};
