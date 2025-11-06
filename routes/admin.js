const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");

// ✅ Get all bookings for admin
router.get("/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: "❌ Failed to load bookings" });
  }
});

module.exports = router;
