import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

import requestIdMiddleware from './middleware/requestId.middleware.js';
import requestLoggerMiddleware from './middleware/requestLogger.middleware.js';
import cacheControlMiddleware from './middleware/cacheControl.middleware.js';
import errorHandlerMiddleware from './middleware/errorHandler.middleware.js';

import docsRouter from './routes/docs.router.js';
import petsRouter from './routes/pets.router.js';
import adoptionsRouter from './routes/adoptions.router.js';
import authRouter from './routes/auth.router.js';
import usersRouter from './routes/users.router.js';
import mocksRouter from './routes/mocks.router.js';
import healthRouter from './routes/health.router.js';
import metricsRouter from './routes/metrics.router.js';
import debugRouter from './routes/debug.router.js';
import { env } from './config/env.js';

import logger from './utils/logger.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middlewares de parseo de cuerpo HTTP
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Archivos estáticos de la interfaz web pública
app.use(express.static(path.join(__dirname, 'public')));

// Middlewares globales requeridos
app.use(requestIdMiddleware);
app.use(requestLoggerMiddleware);
app.use(cacheControlMiddleware());

// Routers de la API

app.use('/api/pets', petsRouter);
app.use('/api/adoptions', adoptionsRouter);
app.use('/api/auth', authRouter);
app.use('/api/users', usersRouter);
app.use('/api/mocks', mocksRouter);
app.use('/api/health', healthRouter);

if (env.isProd === false) {
  app.use('/api', docsRouter);

  app.use('/api/metrics', metricsRouter);
  app.use('/api/debug', debugRouter);
}

// Manejador de rutas no encontradas (404)
app.use((req, res) => {
  logger.warn(`Ruta no encontrada: ${req.method} ${req.url}`);
  res.status(404).json({ status: 'error', message: 'Ruta no encontrada' });
});

// Middleware global de manejo de errores
app.use(errorHandlerMiddleware);

export default app;
