import 'dotenv/config';
// o si usas require: require('dotenv').config();
// esto es para poder levantar mongo atlas.
import dns from 'dns';

if (process.env.NODE_ENV !== 'production') {
  dns.setServers(['8.8.8.8', '8.8.4.4']);
}


import app from './app.js';
import config from './config/config.js';
import { connectDB } from './config/db.js';
import logger from './utils/logger.js';

const PORT = config.port || 8080;

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      logger.info(`[E-Commerce API] Servidor escuchando en http://localhost:${PORT}`);
    });
  } catch (error) {
    logger.error(`[E-Commerce API] Error crítico al iniciar el servidor: ${error.message}`);
    process.exit(1);
  }
};

startServer();

