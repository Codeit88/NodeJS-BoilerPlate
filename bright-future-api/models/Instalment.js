const mongoose = require("mongoose");

const instalmentSchema = new mongoose.Schema({
  university_id: { type: mongoose.Schema.Types.ObjectId, ref: "University" },
  plan_name: { type: String },
  instalment_count: { type: Number },
  downpayment_percentage: { type: Number },
}, { timestamps: true });

module.exports = mongoose.model("Instalment", instalmentSchema);
