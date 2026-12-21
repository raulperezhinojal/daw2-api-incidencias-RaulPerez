import { Router } from "express";
import {
  createIncident,
  getIncident,
  listIncidents,
} from "../controllers/incident.controller";
import { validateIncident } from "../middlewares/validate-incident.middleware.js";

export const incidentRouter = Router();

incidentRouter.get("/", listIncidents);
incidentRouter.get("/:id", getIncident);
incidentRouter.post("/", validateIncident, createIncident);
