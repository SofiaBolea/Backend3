import { Router } from 'express';
import petsController from '../controllers/pets.controller.js';
import { authenticate, admin } from '../middleware/auth.middleware.js';

const router = Router();

/**
 * @swagger
 * /api/pets:
 *   get:
 *     summary: Obtener el catálogo de mascotas disponibles para adopción
 *     tags:
 *       - Mascotas
 *     responses:
 *       200:
 *         description: Listado de mascotas obtenido exitosamente.
 *       500:
 *         description: Error interno del servidor.
 */
router.get('/', petsController.getAllPets);

/**
 * @swagger
 * /api/pets/{pid}:
 *   get:
 *     summary: Obtener detalle de una mascota por su ID
 *     tags:
 *       - Mascotas
 *     parameters:
 *       - name: pid
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Mascota encontrada.
 *       404:
 *         description: Mascota no encontrada.
 */
router.get('/:pid', petsController.getPetById);

/**
 * @swagger
 * /api/pets:
 *   post:
 *     summary: Registrar una nueva mascota (requiere autenticación)
 *     tags:
 *       - Mascotas
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - specie
 *             properties:
 *               name:
 *                 type: string
 *               specie:
 *                 type: string
 *               breed:
 *                 type: string
 *               age:
 *                 type: integer
 *               image:
 *                 type: string
 *     responses:
 *       201:
 *         description: Mascota creada exitosamente.
 *       400:
 *         description: Datos requeridos faltantes.
 */
router.post('/', authenticate, petsController.createPet);

/**
 * @swagger
 * /api/pets/{pid}:
 *   put:
 *     summary: Actualizar datos de una mascota (solo Admin)
 *     tags:
 *       - Mascotas
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: pid
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Mascota actualizada exitosamente.
 *       404:
 *         description: Mascota no encontrada.
 */
router.put('/:pid', authenticate, admin, petsController.updatePet);

/**
 * @swagger
 * /api/pets/{pid}:
 *   delete:
 *     summary: Eliminar una mascota del sistema (solo Admin)
 *     tags:
 *       - Mascotas
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: pid
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Mascota eliminada exitosamente.
 *       404:
 *         description: Mascota no encontrada.
 */
router.delete('/:pid', authenticate, admin, petsController.deletePet);

export default router;
