import { Router } from "express";
import {
  createResume,
  deleteResume,
  getResumeById,
  getUserResumes,
  updateResume,
} from "../controllers/resumeController";
import { uploadResumeImages } from "../controllers/uploadImages";
import protect from "../middlewares/authMiddleware";

const resumeRoutes = Router();

resumeRoutes.post("/", protect, createResume);
resumeRoutes.get("/", protect, getUserResumes);
resumeRoutes.get("/:id", protect, getResumeById);
resumeRoutes.patch("/:id", protect, updateResume);
resumeRoutes.patch("/:id", protect, uploadResumeImages);
resumeRoutes.delete("/:id", protect, deleteResume);

export default resumeRoutes;
