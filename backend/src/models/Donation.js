const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  donorId: String, donor: { type: String, required: true }, bloodGroup: String,
  date: String, camp: String, location: String, units: Number, type: String,
  status: String, notes: String,
}, { timestamps: true });
module.exports = mongoose.models.Donation || mongoose.model("Donation", schema);
