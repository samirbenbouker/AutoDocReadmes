require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");
const cron = require("node-cron");
const { runCleanup } = require("./cleanup");

const uploadRoute = require("./routes/upload");

const app = express();
const PORT = 8000;

// Middleware
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// Rutas
app.use("/", uploadRoute);

// Cron
cron.schedule("*/5 * * * *", () => {
  runCleanup();
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
