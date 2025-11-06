// ✅ Chokotex Cleaning Backend Server Setup

const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const Booking = require("./models/Booking");
const Admin = require("./models/Admin");

dotenv.config();
connectDB(); // ✅ Connect to MongoDB

const app = express();

// ✅ Middleware
app.use(cors());
app.use(express.json());

// ✅ Import Admin Routes
app.use("/admin", require("./routes/admin"));
app.use("/auth", require("./routes/adminAuth"));

// ✅ Test Route
app.get("/", (req, res) => {
  res.send("🌍 Chokotex Cleaning Backend Running Successfully");
});

// ✅ Booking Route (save booking to MongoDB)
app.post("/book", async (req, res) => {
  try {
    console.log("📩 New Booking Received:", req.body);

    const booking = new Booking(req.body);
    await booking.save();

    res.status(200).json({ message: "✅ Booking saved successfully!" });
  } catch (error) {
    console.error("❌ Error saving booking:", error);
    res.status(500).json({ message: "❌ Failed to save booking" });
  }
});

// ✅ Delete Booking Route
app.delete("/admin/booking/:id", async (req, res) => {
  try {
    await Booking.findByIdAndDelete(req.params.id);
    res.send({ success: true });
  } catch (error) {
    console.log(error);
    res.status(500).send({ success: false });
  }
});

// ✅ Create default admin if not exists
async function createDefaultAdmin() {
  const admin = await Admin.findOne({ username: "admin" });
  if (!admin) {
    await Admin.create({ username: "admin", password: "1234" });
    console.log("✅ Default Admin Created → username: admin, password: 1234");
  } else {
    console.log("✅ Admin already exists");
  }
}

createDefaultAdmin();

// ✅ Start Server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

