import { Router } from 'express';
import mocksController from '../controllers/mocks.controller.js';

const router = Router();

/**
 * @swagger
 * /api/mocks/mockingpets:
 *   get:
 *     summary: Generar un listado de mascotas de prueba en memoria
 *     tags:
 *       - Mocks
 *     parameters:
 *       - name: amount
 *         in: query
 *         schema:
 *           type: integer
 *           default: 50
 *     responses:
 *       200:
 *         description: Listado de mascotas mock.
 */
router.get('/mockingpets', mocksController.getMockingPets);

/**
 * @swagger
 * /api/mocks/mockingusers:
 *   get:
 *     summary: Generar un listado de usuarios de prueba en memoria con password hasheada y rol
 *     tags:
 *       - Mocks
 *     parameters:
 *       - name: amount
 *         in: query
 *         schema:
 *           type: integer
 *           default: 50
 *     responses:
 *       200:
 *         description: Listado de usuarios mock.
 */
router.get('/mockingusers', mocksController.getMockingUsers);

/**
 * @swagger
 * /api/mocks/generateData:
 *   post:
 *     summary: Generar e insertar N usuarios y M mascotas en la base de datos
 *     tags:
 *       - Mocks
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               users:
 *                 type: integer
 *                 default: 10
 *               pets:
 *                 type: integer
 *                 default: 10
 *     responses:
 *       201:
 *         description: Datos generados e insertados en la base de datos.
 */
router.post('/generateData', mocksController.generateData);

export default router;
