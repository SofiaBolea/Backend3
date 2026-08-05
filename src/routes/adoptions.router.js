import { Router } from 'express';
import adoptionsController from '../controllers/adoptions.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';

const router = Router();

/**
 * @swagger
 * /api/adoptions:
 *   get:
 *     summary: Obtener todas las adopciones registradas
 *     tags:
 *       - Adopciones
 *     responses:
 *       200:
 *         description: Listado de adopciones.
 */
router.get('/', adoptionsController.getAllAdoptions);

/**
 * @swagger
 * /api/adoptions/{aid}:
 *   get:
 *     summary: Obtener detalle de una adopción por su ID
 *     tags:
 *       - Adopciones
 *     parameters:
 *       - name: aid
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Adopción encontrada.
 *       404:
 *         description: Adopción no encontrada.
 */
router.get('/:aid', adoptionsController.getAdoptionById);

/**
 * @swagger
 * /api/adoptions/{uid}/{pid}:
 *   post:
 *     summary: Procesar la adopción de una mascota por un usuario
 *     tags:
 *       - Adopciones
 *     parameters:
 *       - name: uid
 *         in: path
 *         required: true
 *         description: ID del usuario adoptante
 *         schema:
 *           type: string
 *       - name: pid
 *         in: path
 *         required: true
 *         description: ID de la mascota a adoptar
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Adopción procesada exitosamente.
 *       400:
 *         description: Mascota ya adoptada o error en la solicitud.
 *       404:
 *         description: Usuario o mascota no encontrada.
 */
router.post('/:uid/:pid', adoptionsController.adoptPet);

export default router;
