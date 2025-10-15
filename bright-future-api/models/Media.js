const mongoose = require("mongoose");

const mediaSchema = new mongoose.Schema({
  media_type: { type: String, required: true, enum: ["user","university","department","category","course","student","story","banner"] },
  media_id: { type: mongoose.Schema.Types.ObjectId, required: true },
  file_url: { type: String, required: true },
  file_type: { type: String, required: true, enum: ["image","video","logo"] },
}, { timestamps: true });

module.exports = mongoose.model("Media", mediaSchema);
