import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import routes from "./src/routes/index.js";

dotenv.config();

const app = express();

// __dirname replacement for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Trust Proxy
if (process.env.NODE_ENV === "production") {
  app.set("trust proxy", 1);
}

// Security Middleware
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" },
}));

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  })
);

app.use(morgan("dev"));

// Body Parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate Limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 500,
  standardHeaders: true,
  legacyHeaders: false,
});

app.use("/api", limiter);

// API Routes
app.use("/api", routes);

// Serve uploaded files
app.use("/uploads", express.static(path.join(__dirname, "public/uploads")));

// Health Check
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API Running",
    timestamp: new Date(),
  });
});

// Root Endpoint
app.get("/", (req, res, next) => {
  const buildPath = path.join(__dirname, "build");

  if (fs.existsSync(buildPath)) {
    return next();
  }

  res.json({
    success: true,
    message: "ERP Backend API Running",
  });
});

// Serve React Build (Production)
const buildPath = path.join(__dirname, "build");

if (fs.existsSync(buildPath)) {
  console.log("✅ React build detected");

  app.use(express.static(buildPath));

  app.get(/^\/(?!api|health).*/, (req, res) => {
    res.sendFile(path.join(buildPath, "index.html"));
  });
} else {
  console.log("⚠️ React build not found. Running Backend Only.");
}

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
    ...(process.env.NODE_ENV === "development" && {
      stack: err.stack,
    }),
  });
});

export default app;