import type {
  CreateIncidentInput,
  IIncident,
} from '../interfaces/incident.interface.js';

const incidents: IIncident[] = [
  {
    id: 1,
    title: 'Proyector sin señal',
    priority: 'high',
    resolved: false,
  },
  {
    id: 2,
    title: 'Ratón sustituido',
    priority: 'low',
    resolved: true,
  },
];

let nextId = 3;

export const incidentRepository = {
  findAll(): IIncident[] {
    return [...incidents];
  },

  create(input: CreateIncidentInput): IIncident {
    const incident: IIncident = {
      id: nextId,
      title: input.title,
      priority: input.priority,
      resolved: false,
    };

    nextId += 1;
    incidents.push(incident);

    return incident;
  },

  findById(id: number): IIncident | null {
    return incidents.find((incident) => incident.id === id) ?? null;
  },

  findByTitle(title: string): IIncident | null {
    const normalizedTitle = title.trim().toLowerCase();

    return (
      incidents.find(
        (incident) => incident.title.toLowerCase() === normalizedTitle
      ) ?? null
    );
  },
};
