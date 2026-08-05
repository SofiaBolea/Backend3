import authService from '../services/auth.service.js';
import { successResponse } from '../utils/response.js';

class AuthController {
  register = async (req, res, next) => {
    try {
      const user = await authService.register(req.body);
      return successResponse(res, {
        statusCode: 201,
        message: 'Usuario registrado exitosamente.',
        payload: user
      });
    } catch (error) {
      error.statusCode = error.statusCode || 400;
      next(error);
    }
  };

  login = async (req, res, next) => {
    try {
      const { email, password } = req.body;
      const result = await authService.login(email, password);
      
      return res.status(200).json({
        status: 'success',
        message: 'Autenticación exitosa.',
        token: result.token,
        payload: result.user
      });
    } catch (error) {
      error.statusCode = error.statusCode || 401;
      next(error);
    }
  };

  current = async (req, res, next) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        const error = new Error('No autorizado.');
        error.statusCode = 401;
        return next(error);
      }

      const user = await authService.getCurrentUser(userId);
      return successResponse(res, {
        payload: user
      });
    } catch (error) {
      error.statusCode = error.statusCode || 404;
      next(error);
    }
  };
}

export default new AuthController();
