const mongoose = require("mongoose");

const bannerSchema = new mongoose.Schema({
  university_id: { type: mongoose.Schema.Types.ObjectId, ref: "University" },
  name: { type: String },
  ending_date: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model("Banner", bannerSchema);
