import UserModel from '../models/users.model.js';
import mongoose from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

class UsersRepository {
  constructor() {
    this.users = [
      {
        id: "user-101",
        first_name: "Juan",
        last_name: "Pérez",
        email: "juan.perez@example.com",
        age: 30,
        password: "hashed_password_123",
        role: "user",
        pets: []
      }
    ];
  }

  isDbConnected() {
    return mongoose.connection.readyState === 1;
  }

  formatDoc(doc) {
    if (!doc) return null;
    return {
      id: doc._id ? doc._id.toString() : doc.id,
      ...doc
    };
  }

  async findAll() {
    if (this.isDbConnected()) {
      const dbUsers = await UserModel.find().populate('pets').lean();
      if (dbUsers.length > 0) {
        return dbUsers.map(u => this.formatDoc(u));
      }
    }
    return [...this.users];
  }

  async findById(id) {
    if (this.isDbConnected()) {
      if (mongoose.Types.ObjectId.isValid(id)) {
        const user = await UserModel.findById(id).populate('pets').lean();
        if (user) return this.formatDoc(user);
      }
      const user = await UserModel.findOne({ id }).populate('pets').lean();
      if (user) return this.formatDoc(user);
    }
    return this.users.find(user => user.id === id || user._id === id) || null;
  }

  async findByEmail(email) {
    if (this.isDbConnected()) {
      const user = await UserModel.findOne({ email }).populate('pets').lean();
      if (user) return this.formatDoc(user);
    }
    return this.users.find(user => user.email === email) || null;
  }

  async create(userData) {
    if (this.isDbConnected()) {
      const newUser = await UserModel.create({
        ...userData,
        pets: userData.pets || []
      });
      return this.formatDoc(newUser.toObject());
    }
    const newUser = {
      id: uuidv4(),
      first_name: userData.first_name,
      last_name: userData.last_name,
      email: userData.email,
      age: Number(userData.age),
      password: userData.password,
      role: userData.role || "user",
      pets: userData.pets || []
    };
    this.users.push(newUser);
    return newUser;
  }

  async update(id, updateData) {
    if (this.isDbConnected()) {
      if (mongoose.Types.ObjectId.isValid(id)) {
        const updated = await UserModel.findByIdAndUpdate(id, updateData, { new: true }).populate('pets').lean();
        if (updated) return this.formatDoc(updated);
      }
      const updated = await UserModel.findOneAndUpdate({ id }, updateData, { new: true }).populate('pets').lean();
      if (updated) return this.formatDoc(updated);
    }
    const index = this.users.findIndex(user => user.id === id || user._id === id);
    if (index === -1) return null;

    const updatedUser = {
      ...this.users[index],
      ...updateData,
      id
    };
    this.users[index] = updatedUser;
    return updatedUser;
  }

  async delete(id) {
    if (this.isDbConnected()) {
      let result = null;
      if (mongoose.Types.ObjectId.isValid(id)) {
        result = await UserModel.findByIdAndDelete(id);
      }
      if (!result) {
        result = await UserModel.findOneAndDelete({ id });
      }
      if (result) return true;
    }
    const index = this.users.findIndex(user => user.id === id || user._id === id);
    if (index === -1) return false;
    this.users.splice(index, 1);
    return true;
  }

  clear() {
    this.users = [];
  }
}

export default new UsersRepository();
