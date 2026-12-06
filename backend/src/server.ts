import "dotenv/config";
import express from "express";
import bookRoutes from "./routes/book.routes.js";
import authRoutes from "./routes/auth.routes.js";
import reservationRoutes from "./routes/reservation.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import cors from "cors";
import cookieParser from "cookie-parser";

// Express app creation
const app = express();

// Trust reverse proxy (e.g. Render, Railway, Vercel) for HTTPS cookies and headers
app.set("trust proxy", 1);

// Middleware
app.use(
  cors({
    origin: true,
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json());

// Prevent Safari and edge caches from caching auth-dependent responses
app.use(["/api/auth", "/api/reservations", "/api/admin"], (_req, res, next) => {
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, private");
  res.setHeader("Pragma", "no-cache");
  res.vary("Cookie");
  next();
});

// Health check endpoint, for monitoring and cold-start detection because i use free plan on Render
app.get(["/health", "/api/health"], (_req, res) => {
  res.status(200).json({ status: "ok", uptime: Math.floor(process.uptime()), timestamp: new Date().toISOString() });
});

// Routes
app.use("/api/books", bookRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/reservations", reservationRoutes);
app.use("/api/admin", adminRoutes);

// Server startup
const PORT = Number(process.env.PORT ?? 3000);
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server started on port ${PORT}`);
});