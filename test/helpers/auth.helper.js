import jwt from 'jsonwebtoken';
import { env } from '../../src/config/env.js';

/**
 * Genera un token JWT de prueba firmado con la firma secreta de la aplicación.
 * @param {Object} payloadData - Datos personalizados del usuario (id, role, email)
 * @returns {string} Token JWT
 */
export const generateTestToken = (payloadData = {}) => {
  const defaultPayload = {
    id: 'test-user-id',
    role: 'user',
    email: 'test@example.com'
  };

  return jwt.sign(
    { ...defaultPayload, ...payloadData },
    env.jwtSecret,
    { expiresIn: env.jwtExpireIn || '1h' }
  );
};
