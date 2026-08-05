import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

/**
 * Middleware para verificar la autenticación mediante token JWT en el encabezado Authorization.
 * Delega el manejo de errores al errorHandlerMiddleware centralizado.
 */
export const authenticate = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      const error = new Error('Acceso denegado. No se proporcionó un token de autenticación válido.');
      error.statusCode = 401;
      return next(error);
    }

    const [type, token] = authHeader.split(' ');
    if (type !== 'Bearer' || !token) {
      const error = new Error('Token inválido o expirado.');
      error.statusCode = 401;
      return next(error);
    }

    const decoded = jwt.verify(token, env.jwtSecret);
    req.user = decoded;
    next();
  } catch (err) {
    const error = new Error('Token inválido o expirado.');
    error.statusCode = 401;
    return next(error);
  }
};

/**
 * Verifica que el usuario sea administrador
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 * @returns 
 */
export function admin(req, res, next) {
  if (!req.user) {
    const error = new Error('No autenticado.');
    error.statusCode = 401;
    return next(error);
  }

  if (req.user.role !== 'admin') {
    const error = new Error('No autorizado.');
    error.statusCode = 403;
    return next(error);
  }
  next();
}