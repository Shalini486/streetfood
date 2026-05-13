const mongoose = require("mongoose");

const FoodSchema = new mongoose.Schema({
  name: { type: String, required: true },
  country: { type: String, required: true },
  description: { type: String, required: true },
  imageUrl: { type: String, required: true },
  videoUrl: { type: String },
  recipe: { type: String },
  locations: [
    {
      name: { type: String },
      lat: { type: Number },
      lon: { type: Number },
      address: { type: String },
    }
  ],
  category: { type: String },
}, { timestamps: true });

module.exports = mongoose.model("Food", FoodSchema);
