import mongoose from 'mongoose';
import dns from 'dns';
import { env } from './env.js';
import logger from '../utils/logger.js';

/**
 * Establece la conexión con la base de datos MongoDB utilizando Mongoose.
 */
export const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  // Configurar DNS públicos para resolver problemas de conexión con MongoDB Atlas
  if (env.nodeEnv !== 'production') {
    try {
      dns.setServers(['8.8.8.8', '8.8.4.4']);
    } catch (e) {
      logger.warn(`No se pudieron configurar los servidores DNS alternativos: ${e.message}`);
    }
  }

  try {
    const mongoUrl = env.isTest ? env.mongoUriTest : env.mongoUri;
    const conn = await mongoose.connect(mongoUrl, {
      serverSelectionTimeoutMS: 5000
    });
    logger.info(`[MongoDB] Conexión establecida exitosamente: host=${conn.connection.host}, db=${conn.connection.name}`);
    return conn;
  } catch (error) {
    logger.warn(`[MongoDB] No se pudo conectar a la base de datos (${error.message}). Continuando con modo in-memory.`);
    return null;
  }
};

/**
 * Cierra la conexión activa con MongoDB (útil para apagar el servidor o durante testing).
 */
export const disconnectDB = async () => {
  try {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
      logger.info('[MongoDB] Conexión cerrada exitosamente.');
    }
  } catch (error) {
    logger.error(`[MongoDB] Error al desconectar la base de datos: ${error.message}`);
  }
};
