import usersRepository from '../repositories/users.repository.js';
import { createHash } from '../utils/hash.js';

class UsersService {
  constructor(repository = usersRepository) {
    this.repository = repository;
  }

  async getAllUsers() {
    const users = await this.repository.findAll();
    return users.map(user => {
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    });
  }

  async getUserById(id) {
    if (!id) {
      const error = new Error('El ID de usuario proporcionado es inválido.');
      error.statusCode = 400;
      throw error;
    }

    const user = await this.repository.findById(id);
    if (!user) {
      const error = new Error(`No se encontró el usuario con el ID: ${id}`);
      error.statusCode = 404;
      throw error;
    }

    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  async createUser(userData) {
    const { first_name, last_name, email, age, password, role } = userData || {};

    if (!first_name || !last_name || !email || !age || !password) {
      const error = new Error('Los campos first_name, last_name, email, age y password son obligatorios.');
      error.statusCode = 400;
      throw error;
    }

    const existingUser = await this.repository.findByEmail(email);
    if (existingUser) {
      const error = new Error('El correo electrónico ya se encuentra registrado.');
      error.statusCode = 400;
      throw error;
    }

    const hashedPassword = createHash(password);
    const newUser = await this.repository.create({
      first_name,
      last_name,
      email,
      age: Number(age),
      password: hashedPassword,
      role: role || 'user'
    });

    const { password: _, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
  }

  async updateUser(id, updateData) {
    await this.getUserById(id);

    if (updateData.password) {
      updateData.password = createHash(updateData.password);
    }

    const updatedUser = await this.repository.update(id, updateData);
    const { password, ...userWithoutPassword } = updatedUser;
    return userWithoutPassword;
  }

  async deleteUser(id) {
    await this.getUserById(id);
    return await this.repository.delete(id);
  }
}

export default new UsersService();
