const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  university_id: { type: mongoose.Schema.Types.ObjectId, ref: "University" },
}, { timestamps: true });

module.exports = mongoose.model("Category", categorySchema);
