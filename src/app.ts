import express from 'express';
import { errorMiddleware } from './middlewares/error.middleware.js';
import { incidentRouter } from './routes/incident.routes.js';

const app = express();

app.use(express.json());

app.get('/health', (_request, response) => {
  response.status(200).json({
    status: 'ok',
  });
});

app.use('/api/v1/incidents', incidentRouter);

app.use(errorMiddleware);

export default app;
