const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  bloodGroup: { type: String, required: true }, units: { type: Number, required: true, min: 0 },
  expiryDate: String, status: String, location: String,
}, { timestamps: true });
module.exports = mongoose.models.Inventory || mongoose.model("Inventory", schema);
