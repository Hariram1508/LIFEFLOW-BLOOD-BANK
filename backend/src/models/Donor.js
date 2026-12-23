const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  name: { type: String, required: true }, blood: { type: String, required: true },
  age: { type: Number, min: 18, max: 65 }, gender: String, phone: String,
  email: String, city: String, lastDonation: String, status: String,
}, { timestamps: true });
module.exports = mongoose.models.Donor || mongoose.model("Donor", schema);
