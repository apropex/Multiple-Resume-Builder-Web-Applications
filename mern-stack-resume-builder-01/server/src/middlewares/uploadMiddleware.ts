import { Request } from "express";
import multer from "multer";
import path from "path";
import joinString from "../utils/joinString";

export type FileFilterCallback = (error: Error | null, acceptFile?: boolean) => void;

// Use path.resolve to make sure uploads path works across OS
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, path.resolve("uploads")); // more reliable than "uploads/"
  },
  filename: (_req, file, cb) => {
    // sanitize originalname to prevent weird characters or directory traversal
    const safeName = file.originalname
      .replace(/\s+/g, "_")
      .replace(/[^a-zA-Z0-9._-]/g, "");
    cb(null, joinString(Date.now(), "-", safeName)); // safe, timestamped filenames
  },
});

// Explicit file filter with clear rejection reason
const fileFilter = (req: Request, file: Express.Multer.File, cb: FileFilterCallback) => {
  const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only image files (JPEG, JPG, PNG, WEBP) are allowed"), false);
  }
};

// Centralized upload instance (recommended for consistency)
export const upload = multer({
  storage,
  fileFilter,
  // limits: { fileSize: 5 * 1024 * 1024 } // limit to 5MB per file (safety)
});

export const singleFileUpload = upload.single.bind(upload); // fixed: previously created new multer instance unnecessarily
export const multiFileUpload = upload.array.bind(upload); // same reason as above

/*
import multer from "multer";
import joinString from "../utils/joinString";

import { Request } from "express";

export type FileFilterCallback = (error: Error | null, acceptFile?: boolean) => void;

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, joinString(Date.now(), "-", file.originalname));
  },
});

const fileFilter = (req: Request, file: Express.Multer.File, cb: FileFilterCallback) => {
  const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
  if (allowedTypes.includes(file.mimetype)) cb(null, true);
  else cb(new Error("Only image is allowed"), false);
};

export const upload = multer({ storage, fileFilter });
export const singleFileUpload = multer({ storage, fileFilter }).single;
export const multiFileUpload = multer({ storage, fileFilter }).array;
*/
