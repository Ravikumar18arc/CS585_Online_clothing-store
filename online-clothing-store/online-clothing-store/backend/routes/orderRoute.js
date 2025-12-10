import express from "express";

import {
  allOrders,
  placeOrder,
  placeOrderStripe,
  updateStatus,
  userOrders,
  verifyStripe,
} from "../controller/orderController.js";
import { adminAuth } from "../middleware/adminAuth.js";
import { authUser } from "../middleware/auth.js";

export const orderRouter = express.Router();

// Admin Features
orderRouter.post("/list", adminAuth, allOrders);
orderRouter.post("/status", adminAuth, updateStatus);

// Payment Features
orderRouter.post("/place", authUser, placeOrder);
orderRouter.post("/stripe", authUser, placeOrderStripe);

// user Features
orderRouter.post("/userorders", authUser, userOrders);

// verify Payment
orderRouter.post("/verifyStripe", authUser, verifyStripe);
