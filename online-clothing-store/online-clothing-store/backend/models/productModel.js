import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  images: { type: [String], required: true },
  category: { type: String, required: true },
  subCategory: { type: String },
  sizes: { type: [String], required: true },
  brand: { type: String },
  gender: { type: String },
  inStock: { type: Boolean, default: true },
  bestseller: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

export const productModel =
  mongoose.models.product || mongoose.model("product", productSchema);
