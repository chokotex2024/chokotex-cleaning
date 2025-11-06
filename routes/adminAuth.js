// routes/adminAuth.js
const express = require("express");
const router = express.Router();
const Admin = require("../models/Admin");
const jwt = require("jsonwebtoken");

router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  try {
    const admin = await Admin.findOne({ username });

    if (!admin || admin.password !== password) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // ✅ Generate a simple token
    const token = jwt.sign({ id: admin._id }, "secretkey", { expiresIn: "1d" });

    res.json({ token });
  } catch (err) {
    console.error("❌ Login Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Login check route (for dashboard)
router.post("/login-check", (req, res) => {
  res.json({ success: true });
});

module.exports = router;

