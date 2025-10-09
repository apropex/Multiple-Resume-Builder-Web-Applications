import { Router } from "express";
import {
  getUserProfile,
  loginUser,
  registerUser,
  uploadImage,
} from "../controllers/authController";
import protect from "../middlewares/authMiddleware";
import { singleFileUpload } from "../middlewares/uploadMiddleware";

const authRoutes = Router();

authRoutes.post("/register", registerUser);
authRoutes.post("/login", loginUser);
authRoutes.get("/profile", protect, getUserProfile);

authRoutes.post("/upload-image", singleFileUpload("image"), uploadImage);

export default authRoutes;
