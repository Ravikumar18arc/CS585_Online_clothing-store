import express from "express";
import {
  addProduct,
  productsLists,
  removeProduct,
  singleProduct,
  updateProduct,
} from "../controller/productController.js";
import { adminAuth } from "../middleware/adminAuth.js";

export const productRouter = express.Router();

productRouter.post("/add", adminAuth, addProduct);
productRouter.post("/remove", adminAuth, removeProduct);
productRouter.get("/single/:id", adminAuth, singleProduct);
productRouter.put("/update", adminAuth, updateProduct);
productRouter.get("/list", productsLists);
