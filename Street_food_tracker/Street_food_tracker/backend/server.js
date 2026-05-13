require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const locationRoutes = require("./routes/locationRoutes"); // Import the location route

// Import Routes
const foodRoutes = require("./routes/foodRoutes");
const authRoutes = require("./routes/authRoutes");
const app = express();



// Middleware
app.use(express.json());
app.use(cors());
app.use("/api/locations", locationRoutes); // Use the location API route
// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ MongoDB Connection Error:", err));


// API Routes
app.use("/api/foods", foodRoutes);
app.use("/api/auth", authRoutes);

// Simple API Route
app.get("/", (req, res) => {
    res.send("🍜 Welcome to Global Street Food Explorer API!");
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
