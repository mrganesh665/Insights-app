const mongoose = require("mongoose");

const businessSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    address: { type: String, required: true },
    phone: { type: String, required: true },
    rating: { type: Number, required: true, min: 0, max: 5 },
    total_reviews: { type: Number, required: true, default: 0 },
  },
  { timestamps: true }
);



module.exports = mongoose.model("Business", businessSchema);
