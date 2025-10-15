const mongoose = require("mongoose");

const couponSchema = new mongoose.Schema({
  name: { type: String, required: true },
  total: { type: Number },
  redeemed: { type: Number, default: 0 },
  university_id: { type: mongoose.Schema.Types.ObjectId, ref: "University" },
  count_type: { type: String },
  usage_limit: { type: Number },
  discount: { type: Number },
  unit: { type: String, enum: ["percentage","fixed"] },
  coupon_code: { type: String, unique: true },
  validity_date: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model("Coupon", couponSchema);
