import mongoose from 'mongoose';

const petCollection = 'pets';

const petSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    specie: { type: String, required: true },
    breed: { type: String, required: true, default: 'Mestizo' },
    age: { type: Number, required: true, default: 1 },
    adopted: { type: Boolean, default: false },
    owner: { type: mongoose.Schema.Types.Mixed, ref: 'users', default: null },
    image: { type: String, default: '' }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

const PetModel = mongoose.model(petCollection, petSchema);
export default PetModel;
