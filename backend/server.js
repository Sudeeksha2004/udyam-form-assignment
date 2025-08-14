const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const { Pool } = require("pg");

const app = express();
const PORT = 5001;

// PostgreSQL connection
const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL || "postgresql://postgres:postgres@db:5432/udyam",
});

// Middleware
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"],
  })
);
app.use(bodyParser.json());

// ✅ Step 1: Aadhaar/PAN basic validation
app.post("/validate", (req, res) => {
  console.log("📥 /validate called:", req.body);

  const { aadhaar_number, entrepreneur_name, declaration_consent, pan_number } =
    req.body;
  let errors = {};

  // Aadhaar check
  if (aadhaar_number && !/^\d{12}$/.test(aadhaar_number)) {
    errors.aadhaar_number = "Invalid Aadhaar number (must be 12 digits)";
  }

  // Name check
  if (!entrepreneur_name || entrepreneur_name.trim() === "") {
    errors.entrepreneur_name = "Entrepreneur name is required";
  }

  // Consent check
  if (!declaration_consent) {
    errors.declaration_consent = "Consent must be given";
  }

  // PAN check (only if PAN provided)
  if (pan_number && !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan_number)) {
    errors.pan_number = "Invalid PAN number format";
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  return res.json({ success: true, message: "Validation passed" });
});

// ✅ Step 2: Send OTP (mock)
app.post("/send-otp", (req, res) => {
  console.log("📩 OTP request for Aadhaar:", req.body.aadhaar_number);
  res.json({
    success: true,
    message: "OTP sent successfully! Use 123456 for testing.",
  });
});

// ✅ Step 3: Verify OTP (mock)
app.post("/verify-otp", (req, res) => {
  console.log("🔍 Verifying OTP:", req.body);
  const { otp } = req.body;

  if (otp === "123456") {
    return res.json({ success: true, message: "OTP verified successfully" });
  }

  return res.status(400).json({ success: false, message: "Invalid OTP" });
});

// ✅ Step 4: Submit final data (DB insert)
app.post("/submit", async (req, res) => {
  console.log("📝 Final submission received:", req.body);
  const {
    aadhaar_number,
    entrepreneur_name,
    pan_number,
    organisation_type,
  } = req.body;

  try {
    await pool.query(
      `INSERT INTO registrations (aadhaar_number, entrepreneur_name, pan_number, organisation_type)
       VALUES ($1, $2, $3, $4)`,
      [aadhaar_number, entrepreneur_name, pan_number, organisation_type]
    );

    res.json({
      success: true,
      message: "Registration successful! Data saved to DB.",
    });
  } catch (err) {
    console.error("❌ Database insert error:", err);
    res
      .status(500)
      .json({ success: false, message: "Database error", error: err.message });
  }
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
