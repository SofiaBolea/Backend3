import { Router } from 'express';
import config from '../config/config.js';

const router = Router();

/**
 * @swagger
 * /api/health:
 *   get:
 *     summary: Healthcheck del servicio E-Commerce API
 *     tags:
 *       - Salud
 *     responses:
 *       200:
 *         description: Estado operativo del servidor.
 */
router.get('/', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'ecommerce-api',
    environment: config.env,
    timestamp: new Date().toISOString()
  });
});

export default router;
