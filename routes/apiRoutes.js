// API routes for Hybrid Powertech
const express = require("express");
const router = express.Router();
const { createLead, calculate } = require("../controllers/apiController");
const {
  createQuote,
  listQuotes,
  updateQuoteStatus,
} = require("../controllers/quotesController");

// Legacy lead form + calculator
router.post("/leads", createLead);
router.post("/calculate", calculate);

// Full quotation-request lifecycle (used by public form + admin dashboard)
router.post("/quotes", createQuote);
router.get("/quotes", listQuotes);
router.put("/quotes/:id/status", updateQuoteStatus);

module.exports = router;
