const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  name: { type: String, required: true }, type: String, city: String,
  contact: String, email: String, address: String, status: String,
}, { timestamps: true });
module.exports = mongoose.models.Hospital || mongoose.model("Hospital", schema);
