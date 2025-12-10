import express from "express";
import {
  loginUser,
  registerUser,
  adminLogin,
} from "../controller/userController.js";

export const userRouter = express.Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);
userRouter.post("/admin", adminLogin);
