import type { ErrorRequestHandler } from "express";
import { AppError } from "./app-error";

type ExpressError = {
  type?: unknown;
  status?: unknown;
  statusCode?: unknown;
  message?: unknown;
};

export const errorMiddleware: ErrorRequestHandler = (
  error: unknown,
  _request,
  response,
  _next,
): void => {
  if (error instanceof AppError) {
    response.status(error.statusCode).json({
      error: error.message,
    });

    return;
  }

  response.status(500).json({
    error: 'Error interno del servidor',
  });
};
