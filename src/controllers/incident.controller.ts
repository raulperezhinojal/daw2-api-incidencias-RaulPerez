import type {
  NextFunction,
  Request,
  Response,
} from "express";
import { AppError } from "../middlewares/app-error";
import type { CreateIncidentInput } from "../interfaces/incident.interface";
import { incidentService } from "../services/incident.service";

export const listIncidents = (
  _request: Request,
  response: Response,
): void => {
  response.status(200).json({
    data: incidentService.list(),
  });
};

export const getIncident = (
  request: Request,
  response: Response,
  next: NextFunction,
): void => {
  try {
    const id = Number(request.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      throw new AppError(
        "El ID debe ser un entero positivo",
        400,
      );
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
  next: NextFunction,
): void => {
  try {
    const input = request.body as CreateIncidentInput;

    response.status(201).json({
      data: incidentService.create(input),
    });
  } catch (error) {
    next(error);
  }
};
