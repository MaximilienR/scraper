import express from "express";
import { scrapeBooks } from "../controllers/scrapeController.js.js";
const router = express.Router();

router.post("/scrape", scrapeBooks);

export default router;
