import cors from "cors";
import express, { json as expressJson } from "express";
import path from "path";
import _env from "./config";
import connectDB from "./config/db";
import authRoutes from "./routes/authRoutes";
import resumeRoutes from "./routes/resumeRoutes";

const { use, listen } = express();

// MIDDLEWARE
use(
  cors({
    origin: _env.client_url || "*",
    methods: ["GET", "PUT", "POST", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

use(expressJson());

//

use("/api/auth", authRoutes);
use("/api/resume", resumeRoutes);

//

// Server uploads folder
use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"), {
    setHeaders: (res, path) => {
      res.set("Access-Control-Allow-Origin", _env.client_url);
    },
  }),
);

//

listen(_env.port, async () => {
  await connectDB();
  console.log(`Server running on port ${_env.port}`);
});
