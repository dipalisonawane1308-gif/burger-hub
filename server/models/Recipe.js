import mongoose from 'mongoose';

const recipeIngredientSchema = new mongoose.Schema({
  inventoryItemName: { type: String, required: true },
  quantity: { type: Number, required: true },
  unit: { type: String, default: 'PCS' }
}, { _id: false });

const recipeSchema = new mongoose.Schema({
  productName: { type: String, required: true, unique: true },
  ingredients: [recipeIngredientSchema],
  prepTimeMinutes: { type: Number, default: 8 },
  notes: { type: String }
}, { timestamps: true });

export const Recipe = mongoose.model('Recipe', recipeSchema);
