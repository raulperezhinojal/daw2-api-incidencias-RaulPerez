import type { NextFunction, Request, Response } from "express";
import Joi from "joi";
import { AppError } from "./app-error";

const incidentSchema = Joi.object({
  title: Joi.string()
    .required()
    .custom((value: string, helpers) => {
      if (value.trim().length === 0) {
        return helpers.error("string.empty");
      }

      if (value !== value.trim()) {
        return helpers.error("string.trim");
      }

      return value;
    })
    .messages({
      "any.required": "El título es obligatorio",
      "string.empty": "El título no puede estar vacío",
      "string.trim": "El título no puede tener espacios sobrantes",
      "string.base": "El título debe ser un texto",
    }),

  priority: Joi.string()
    .valid("low", "high")
    .required()
    .messages({
      "any.required": "La prioridad es obligatoria",
      "any.only": "La prioridad debe ser low o high",
      "string.base": "La prioridad debe ser un texto",
    }),
}).required().unknown(false);

export const validateIncident = (
  request: Request,
  _response: Response,
  next: NextFunction,
): void => {
  const { error, value } = incidentSchema.validate(request.body, {
    abortEarly: false,
  });

  if (error !== undefined) {
    next(new AppError(error.details[0].message, 400));
    return;
  }

  request.body = value;
  next();
};
