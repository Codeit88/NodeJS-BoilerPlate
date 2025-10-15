const mongoose = require("mongoose");

const countSchema = new mongoose.Schema({
  count_type: { type: String, required: true },
  entity_type: { type: String, required: true, enum: ["university","department","category","student","course"] },
  entity_id: { type: mongoose.Schema.Types.ObjectId, required: true },
  value: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model("Count", countSchema);
