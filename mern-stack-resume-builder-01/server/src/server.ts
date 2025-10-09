import cors from "cors";
import express, { json as expressJson } from "express";
import path from "path";
import _env from "./config";
import connectDB from "./config/db";
import authRoutes from "./routes/authRoutes";
import resumeRoutes from "./routes/resumeRoutes";

const app = express();

// MIDDLEWARE
app.use(
  cors({
    origin: _env.client_url || "*",
    methods: ["GET", "PUT", "POST", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(expressJson());

//

app.use("/api/auth", authRoutes);
app.use("/api/resume", resumeRoutes);

//

// Server uploads folder
// Always serve from the same place multer saves to
const uploadsPath = path.resolve("uploads");

app.use(
  "/uploads",
  express.static(uploadsPath, {
    setHeaders: (res) => {
      res.set("Access-Control-Allow-Origin", _env.client_url);
    },
  })
);

//

app.listen(_env.port, async () => {
  await connectDB();
  console.log(`Server running on port ${_env.port}`);
});
