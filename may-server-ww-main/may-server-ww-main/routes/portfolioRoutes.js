

import express from "express";

import {
  createPortfolio,
  getPortfolio,
  updatePortfolio,
  deletePortfolio,
  getPortfolioSummary,
  getProfileSummary,
} from "../controllers/portfolioController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/profile-summary", protect, getProfileSummary);

router.get("/summary", protect, getPortfolioSummary);

router.post("/", protect, createPortfolio);

router.get("/", protect, getPortfolio);

router.put("/:id", protect, updatePortfolio);

router.delete("/:id", protect, deletePortfolio);

export default router;