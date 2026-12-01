import type { ErrorRequestHandler } from 'express';
import { AppError } from './app-error.js';

export const errorMiddleware: ErrorRequestHandler = (
  error,
  _request,
  response,
  _next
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
