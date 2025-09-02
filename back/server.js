import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";

import connectDB from "./config/db.js";
import scrapeRoutes from "./routes/scrapeRoutes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// ----- Middleware -----
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../public"))); // pour le PDF et front

// ----- Connexion MongoDB -----
connectDB();

// ----- Routes -----
app.use("/api", scrapeRoutes);

// ----- Serveur -----
app.listen(PORT, () => console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`));
