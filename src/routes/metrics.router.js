import { Router } from 'express';
import { successResponse } from '../utils/response.js';

const router = Router();

/**
 * @swagger
 * /api/metrics:
 *   get:
 *     summary: Obtener métricas del sistema y del proceso Node.js
 *     tags:
 *       - Métricas
 *     responses:
 *       200:
 *         description: Métricas del servidor obtenidas exitosamente.
 */
router.get('/', (req, res) => {
  const memoryUsage = process.memoryUsage();
  const metricsData = {
    uptimeSeconds: Math.floor(process.uptime()),
    memoryUsage: {
      rssMB: (memoryUsage.rss / 1024 / 1024).toFixed(2),
      heapTotalMB: (memoryUsage.heapTotal / 1024 / 1024).toFixed(2),
      heapUsedMB: (memoryUsage.heapUsed / 1024 / 1024).toFixed(2)
    },
    nodeVersion: process.version,
    platform: process.platform,
    timestamp: new Date().toISOString()
  };

  return res.status(200).json({
    status: 'success',
    metrics: metricsData
  });
});

export default router;
