// Controllers for /api/leads and /api/calculate
const db = require("../config/db");

/**
 * POST /api/leads
 * Body: { name, phone, line_id?, monthly_bill?, usage_time? }
 * Validates input, inserts into `leads`, returns success.
 */
exports.createLead = async (req, res) => {
  try {
    const {
      name,
      phone,
      line_id = null,
      monthly_bill = 0,
      usage_time = null,
    } = req.body || {};

    // --- Basic validation ---
    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return res.status(400).json({ success: false, message: "Invalid name" });
    }
    const cleanPhone = String(phone || "").replace(/[-\s]/g, "");
    if (!/^\d{9,10}$/.test(cleanPhone)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid phone number" });
    }
    const bill = Number(monthly_bill) || 0;
    if (bill < 0) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid monthly_bill" });
    }

    const [result] = await db.execute(
      `INSERT INTO leads (name, phone, line_id, monthly_bill, usage_time)
       VALUES (?, ?, ?, ?, ?)`,
      [name.trim(), cleanPhone, line_id, bill, usage_time],
    );

    return res.status(201).json({
      success: true,
      message: "Lead created successfully",
      id: result.insertId,
    });
  } catch (err) {
    console.error("[createLead] error:", err);
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};

/**
 * POST /api/calculate
 * Body: { monthly_bill }
 * Recommends a system size, computes savings, logs it, and returns the result.
 */
exports.calculate = async (req, res) => {
  try {
    const bill = Number(req.body?.monthly_bill);
    if (!Number.isFinite(bill) || bill <= 0) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid monthly_bill" });
    }

    // --- System sizing logic ---
    let recommendedSystem;
    if (bill <= 4000) {
      recommendedSystem = "Size S (3kW)";
    } else if (bill <= 8000) {
      recommendedSystem = "Size M (5kW)";
    } else {
      recommendedSystem = "Size L (10kW)";
    }

    // Savings assumed at 70% of the monthly bill
    const estimatedSaving = Math.round(bill * 0.7 * 100) / 100;

    // Log the calculation for analytics
    await db.execute(
      `INSERT INTO calculator_logs (monthly_bill, recommended_system, estimated_saving)
       VALUES (?, ?, ?)`,
      [bill, recommendedSystem, estimatedSaving],
    );

    return res.json({
      success: true,
      data: {
        monthly_bill: bill,
        recommended_system: recommendedSystem,
        estimated_saving: estimatedSaving,
      },
    });
  } catch (err) {
    console.error("[calculate] error:", err);
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};
