const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  donor: { type: String, required: true }, phone: String, bloodGroup: String,
  camp: String, date: String, time: String, status: String, notes: String,
}, { timestamps: true });
module.exports = mongoose.models.Appointment || mongoose.model("Appointment", schema);
