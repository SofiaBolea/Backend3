import { Router } from 'express';
import config from '../config/config.js';

const router = Router();

/**
 * @swagger
 * /api/debug/info:
 *   get:
 *     summary: Información de diagnóstico y estado del entorno
 *     tags:
 *       - Debug
 *     responses:
 *       200:
 *         description: Información de depuración.
 */
router.get('/info', (req, res) => {
  res.status(200).json({
    status: 'success',
    debug: {
      environment: config.env,
      pid: process.pid,
      cwd: process.cwd(),
      nodeEnv: process.env.NODE_ENV || 'not-set',
      requestId: req.id || null
    }
  });
});

/**
 * @swagger
 * /api/debug/echo:
 *   post:
 *     summary: Eco de datos para pruebas de integración
 *     tags:
 *       - Debug
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Devuelve exactamente los datos recibidos.
 */
router.post('/echo', (req, res) => {
  res.status(200).json({
    status: 'success',
    receivedHeaders: req.headers,
    receivedBody: req.body,
    requestId: req.id || null
  });
});

export default router;
