import logger from '../utils/logger.js';
import config from '../config/config.js';
import { errorResponse } from '../utils/response.js';

const errorHandlerMiddleware = (err, req, res, next) => {
  logger.error('Error no capturado en la aplicación:', {
    requestId: req.id,
    error: err.message,
    stack: err.stack
  });

  const statusCode = err.statusCode || 500;
  const isProd = process.env.NODE_ENV === 'production' || config.isProduction;

  const responseMessage = (isProd && statusCode === 500)
    ? 'Error interno del servidor.'
    : (err.message || 'Error interno del servidor.');

  return errorResponse(res, statusCode, responseMessage);
};

export default errorHandlerMiddleware;
