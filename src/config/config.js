import dotenv from 'dotenv';

dotenv.config();

const environment = process.env.NODE_ENV || 'development';

const config = {
  env: environment,
  isProduction: environment === 'production',
  isDevelopment: environment === 'development',
  isTesting: environment === 'testing' || environment === 'test',
  
  port: parseInt(process.env.PORT, 10) || 8080,
  logLevel: process.env.LOG_LEVEL || (environment === 'production' ? 'warn' : 'debug'),
  
  databaseUrl: process.env.DATABASE_URL || 'mongodb://localhost:27017/ecommerce_dev',
  jwtSecret: process.env.JWT_SECRET || 'default_dev_secret_key',
  timeoutMs: parseInt(process.env.TIMEOUT_MS, 10) || 5000
};

export default config;
