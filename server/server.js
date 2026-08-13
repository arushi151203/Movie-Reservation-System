import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import theatreRoutes from "./routes/theatreRoutes.js";
import showtimeRoutes from "./routes/showtimeRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
dotenv.config();

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/theatres", theatreRoutes);
app.use("/api/showtimes", showtimeRoutes);

app.use("/api/bookings", bookingRoutes);

// Health Check Endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "OK", message: "CineVault API Server is running" });
});

// Root Endpoint
app.get("/", (req, res) => {
  res.send("CineVault Backend API Server");
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: "API Route Not Found" });
});

// Error Handler Middleware
app.use((err, req, res, next) => {
  console.error("Server Error:", err.stack);
  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 CineVault Server running on http://localhost:${PORT}`);
});
