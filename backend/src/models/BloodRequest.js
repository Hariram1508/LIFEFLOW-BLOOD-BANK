const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  hospital: { type: String, required: true }, contact: String, group: String,
  units: { type: Number, required: true, min: 1 }, priority: String, date: String,
  city: String, status: { type: String, default: "Pending" }, reason: String,
}, { timestamps: true });
module.exports = mongoose.models.BloodRequest || mongoose.model("BloodRequest", schema);
