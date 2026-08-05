import usersService from '../services/users.service.js';
import logger from '../utils/logger.js';
import { successResponse } from '../utils/response.js';

class UsersController {
  constructor(service = usersService) {
    this.service = service;
  }

  getAllUsers = async (req, res, next) => {
    try {
      logger.info('GET /api/users - Obteniendo listado de usuarios');
      const users = await this.service.getAllUsers();
      return successResponse(res, { payload: users });
    } catch (error) {
      next(error);
    }
  };

  getUserById = async (req, res, next) => {
    try {
      const { id } = req.params;
      logger.info(`GET /api/users/${id} - Obteniendo usuario por ID`);
      const user = await this.service.getUserById(id);
      return successResponse(res, { payload: user });
    } catch (error) {
      next(error);
    }
  };

  createUser = async (req, res, next) => {
    try {
      logger.info('POST /api/users - Creando usuario');
      const createdUser = await this.service.createUser(req.body);
      return successResponse(res, {
        statusCode: 201,
        payload: createdUser,
        message: 'Usuario creado exitosamente.'
      });
    } catch (error) {
      next(error);
    }
  };

  updateUser = async (req, res, next) => {
    try {
      const { id } = req.params;
      logger.info(`PUT /api/users/${id} - Actualizando datos de usuario`);
      const updatedUser = await this.service.updateUser(id, req.body);
      return successResponse(res, {
        payload: updatedUser,
        message: 'Usuario actualizado exitosamente.'
      });
    } catch (error) {
      next(error);
    }
  };

  deleteUser = async (req, res, next) => {
    try {
      const { id } = req.params;
      logger.info(`DELETE /api/users/${id} - Eliminando usuario`);
      await this.service.deleteUser(id);
      return successResponse(res, {
        message: 'Usuario eliminado exitosamente.'
      });
    } catch (error) {
      next(error);
    }
  };
}

export default new UsersController();
