// Controllers for /api/quotes
// Handles the full quotation-request lifecycle (list, create, update status).
const db = require("../config/db");

const ALLOWED_STATUS = ["New", "Contacted", "Closed"];

/**
 * POST /api/quotes
 * Body: full quotation form payload (see schema.sql -> quote_requests).
 */
exports.createQuote = async (req, res) => {
  try {
    const b = req.body || {};

    const fullName = String(b.full_name || "").trim();
    const cleanPhone = String(b.phone || "").replace(/[-\s]/g, "");

    if (fullName.length < 2) {
      return res.status(400).json({ success: false, message: "Invalid full_name" });
    }
    if (!/^\d{9,10}$/.test(cleanPhone)) {
      return res.status(400).json({ success: false, message: "Invalid phone" });
    }

    const payload = [
      fullName,
      cleanPhone,
      b.line_id || null,
      b.email || null,
      b.province || null,
      b.contact_time || null,
      b.interested_system || null,
      b.usage_time || null,
      b.building_type || null,
      b.roof_type || null,
      Number(b.monthly_bill) || 0,
      Number(b.roof_area) || 0,
      Number(b.budget) || 0,
      b.urgency || null,
      b.interested_package || null,
      b.has_ev_plan ? 1 : 0,
      b.additional_comments || null,
    ];

    const [result] = await db.execute(
      `INSERT INTO quote_requests
        (full_name, phone, line_id, email, province, contact_time,
         interested_system, usage_time, building_type, roof_type,
         monthly_bill, roof_area, budget, urgency, interested_package,
         has_ev_plan, additional_comments)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      payload,
    );

    return res.status(201).json({
      success: true,
      message: "Quote request created",
      id: result.insertId,
    });
  } catch (err) {
    console.error("[createQuote] error:", err);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};

/**
 * GET /api/quotes
 * Returns all quote requests ordered by created_at DESC.
 */
exports.listQuotes = async (_req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT * FROM quote_requests ORDER BY created_at DESC`,
    );
    return res.json({ success: true, data: rows });
  } catch (err) {
    console.error("[listQuotes] error:", err);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};

/**
 * PUT /api/quotes/:id/status
 * Body: { status: 'New' | 'Contacted' | 'Closed' }
 */
exports.updateQuoteStatus = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { status } = req.body || {};
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ success: false, message: "Invalid id" });
    }
    if (!ALLOWED_STATUS.includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status" });
    }

    const [result] = await db.execute(
      `UPDATE quote_requests SET status = ? WHERE id = ?`,
      [status, id],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "Quote not found" });
    }
    return res.json({ success: true, message: "Status updated" });
  } catch (err) {
    console.error("[updateQuoteStatus] error:", err);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};
