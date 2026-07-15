// Entry point for the Hybrid Powertech API
// Run with:  node server.js   (or:  npm run dev)
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const apiRoutes = require("./routes/apiRoutes");

const app = express();
const PORT = Number(process.env.PORT) || 5000;

// --- CORS: อัปเดตให้รองรับพอร์ต 8080 ตามที่รันในปัจจุบัน ---
app.use(
  cors({
    // เปลี่ยนจาก 5173 เป็น 8080 หรือถ้ามี .env ให้ใช้ค่าจาก .env
    origin: process.env.CORS_ORIGIN || "http://localhost:8080",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true,
  }),
);

// JSON body parsing
app.use(express.json({ limit: "1mb" }));

// Health check
app.get("/", (_req, res) => {
  res.json({ service: "hybrid-powertech-api", status: "ok" });
});

// Mount API routes at /api
app.use("/api", apiRoutes);

// 404 fallback
app.use((_req, res) => {
  res.status(404).json({ success: false, message: "Not found" });
});

app.listen(PORT, () => {
  console.log(`🚀 Hybrid Powertech API running on http://localhost:${PORT}`);
});