import PetModel from '../models/pets.model.js';
import mongoose from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

class PetsRepository {
  constructor() {
    this.pets = [
      {
        id: "pet-101",
        name: "Firulais",
        specie: "Perro",
        breed: "Golden Retriever",
        age: 3,
        adopted: false,
        owner: null,
        image: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=600&q=80"
      },
      {
        id: "pet-102",
        name: "Michi",
        specie: "Gato",
        breed: "Siames",
        age: 2,
        adopted: false,
        owner: null,
        image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80"
      },
      {
        id: "pet-103",
        name: "Rocky",
        specie: "Perro",
        breed: "Bulldog Francés",
        age: 1,
        adopted: false,
        owner: null,
        image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=600&q=80"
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
      const dbPets = await PetModel.find().populate('owner').lean();
      if (dbPets.length > 0) {
        return dbPets.map(p => this.formatDoc(p));
      }
    }
    return [...this.pets];
  }

  async findById(id) {
    if (this.isDbConnected()) {
      if (mongoose.Types.ObjectId.isValid(id)) {
        const pet = await PetModel.findById(id).populate('owner').lean();
        if (pet) return this.formatDoc(pet);
      }
      const pet = await PetModel.findOne({ id }).populate('owner').lean();
      if (pet) return this.formatDoc(pet);
    }
    return this.pets.find(pet => pet.id === id || pet._id === id) || null;
  }

  async create(petData) {
    if (this.isDbConnected()) {
      const newPet = await PetModel.create(petData);
      return this.formatDoc(newPet.toObject());
    }
    const newPet = {
      id: uuidv4(),
      name: petData.name,
      specie: petData.specie || "Perro",
      breed: petData.breed || "Mestizo",
      age: Number(petData.age) || 1,
      adopted: petData.adopted !== undefined ? Boolean(petData.adopted) : false,
      owner: petData.owner || null,
      image: petData.image || "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=600&q=80"
    };
    this.pets.push(newPet);
    return newPet;
  }

  async update(id, updateData) {
    if (this.isDbConnected()) {
      if (mongoose.Types.ObjectId.isValid(id)) {
        const updated = await PetModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
        if (updated) return this.formatDoc(updated);
      }
      const updated = await PetModel.findOneAndUpdate({ id }, updateData, { new: true }).lean();
      if (updated) return this.formatDoc(updated);
    }
    const index = this.pets.findIndex(pet => pet.id === id || pet._id === id);
    if (index === -1) return null;

    const updatedPet = {
      ...this.pets[index],
      ...updateData,
      id
    };
    this.pets[index] = updatedPet;
    return updatedPet;
  }

  async delete(id) {
    if (this.isDbConnected()) {
      let result = null;
      if (mongoose.Types.ObjectId.isValid(id)) {
        result = await PetModel.findByIdAndDelete(id);
      }
      if (!result) {
        result = await PetModel.findOneAndDelete({ id });
      }
      if (result) return true;
    }
    const index = this.pets.findIndex(pet => pet.id === id || pet._id === id);
    if (index === -1) return false;
    this.pets.splice(index, 1);
    return true;
  }

  clear() {
    this.pets = [];
  }
}

export default new PetsRepository();
