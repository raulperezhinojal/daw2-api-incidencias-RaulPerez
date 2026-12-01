import { AppError } from '../middlewares/app-error.js';
import type { IIncident } from '../interfaces/incident.interface.js';
import { incidentRepository } from '../repositories/incident.repository.js';

export const incidentService = {
  list(): IIncident[] {
    return incidentRepository.findAll();
  },

  getById(id: number): IIncident {
    const incident = incidentRepository.findById(id);

    if (incident === null) {
      throw new AppError('Incidencia no encontrada', 404);
    }

    return incident;
  },
};
