import logger from '../utils/logger.js';

const requestLoggerMiddleware = (req, res, next) => {
  const reqIdStr = req.id ? ` [ReqID: ${req.id}]` : '';
  logger.info(`HTTP ${req.method} ${req.originalUrl || req.url}${reqIdStr}`);
  next();
};

export default requestLoggerMiddleware;
