import mongoose from 'mongoose';

const adoptionCollection = 'adoptions';

const adoptionSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.Mixed, ref: 'users', required: true },
    pet: { type: mongoose.Schema.Types.Mixed, ref: 'pets', required: true }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

const AdoptionModel = mongoose.model(adoptionCollection, adoptionSchema);
export default AdoptionModel;
