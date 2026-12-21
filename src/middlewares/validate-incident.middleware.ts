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
