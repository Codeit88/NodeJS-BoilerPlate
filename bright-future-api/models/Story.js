const mongoose = require("mongoose");

const storySchema = new mongoose.Schema({
  university_id: { type: mongoose.Schema.Types.ObjectId, ref: "University" },
  ending_date: { type: Date },
  status: { type: String, default: "active" },
}, { timestamps: true });

module.exports = mongoose.model("Story", storySchema);
