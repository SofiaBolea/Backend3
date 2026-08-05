import jwt from 'jsonwebtoken';
import usersRepository from '../repositories/users.repository.js';
import { env } from '../config/env.js';
import { createHash, isValidPassword } from '../utils/hash.js';

class AuthService {
  async register(userData) {
    const { first_name, last_name, email, age, password, role } = userData;

    if (!first_name || !last_name || !email || !age || !password) {
      const error = new Error('Todos los campos son obligatorios: first_name, last_name, email, age, password.');
      error.statusCode = 400;
      throw error;
    }

    const existingUser = await usersRepository.findByEmail(email);
    if (existingUser) {
      const error = new Error('El usuario con este correo electrónico ya se encuentra registrado.');
      error.statusCode = 400;
      throw error;
    }

    // Hashear contraseña
    const hashedPassword = createHash(password);

    // Crear usuario
    const newUser = await usersRepository.create({
      first_name,
      last_name,
      email,
      age: Number(age),
      password: hashedPassword,
      role: role || 'user',
      pets: []
    });

    const { password: _, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
  }

  async login(email, password) {
    if (!email || !password) {
      const error = new Error('Debe proporcionar un correo electrónico y una contraseña.');
      error.statusCode = 400;
      throw error;
    }

    const user = await usersRepository.findByEmail(email);
    if (!user) {
      const error = new Error('Credenciales inválidas.');
      error.statusCode = 401;
      throw error;
    }

    const isPasswordValid = isValidPassword(user, password);
    if (!isPasswordValid) {
      const error = new Error('Credenciales inválidas.');
      error.statusCode = 401;
      throw error;
    }

    const userId = user._id || user.id;

    // Generar token JWT
    const token = jwt.sign(
      { id: userId, email: user.email, role: user.role },
      env.jwtSecret,
      { expiresIn: env.jwtExpireIn || '1h' }
    );

    const { password: _, ...userWithoutPassword } = user;

    return {
      token,
      user: userWithoutPassword
    };
  }

  async getCurrentUser(userId) {
    const user = await usersRepository.findById(userId);
    if (!user) {
      const error = new Error('Usuario no encontrado.');
      error.statusCode = 404;
      throw error;
    }
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
}

export default new AuthService();
