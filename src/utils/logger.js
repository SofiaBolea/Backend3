import winston from 'winston';
import config from '../config/config.js';

const devFormat = winston.format.combine(
  winston.format.colorize(),
  winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  winston.format.printf(({ level, message, timestamp, stack, ...meta }) => {
    let logMessage = `${timestamp} [${level}]: ${message}`;
    if (Object.keys(meta).length > 0) {
      logMessage += ` ${JSON.stringify(meta)}`;
    }
    if (stack) {
      logMessage += `\nStack: ${stack}`;
    }
    return logMessage;
  })
);

const prodFormat = winston.format.combine(
  winston.format.timestamp(),
  winston.format.errors({ stack: true }),
  winston.format.json()
);

let logLevel = config.logLevel;
let selectedFormat = devFormat;

if (config.isProduction) {
  logLevel = 'warn';
  selectedFormat = prodFormat;
} else if (config.isTesting) {
  logLevel = 'error';
}

const logger = winston.createLogger({
  level: logLevel,
  format: selectedFormat,
  transports: [
    new winston.transports.Console()
  ]
});

export default logger;
