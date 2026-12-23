const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  name: { type: String, required: true }, venue: String, city: String, organizer: String,
  contact: String, date: String, endDate: String, startTime: String, endTime: String,
  capacity: Number, registered: Number, status: String, description: String,
}, { timestamps: true });
module.exports = mongoose.models.DonationCamp || mongoose.model("DonationCamp", schema);
