const mongoose = require("mongoose");

const invoiceSchema = new mongoose.Schema({
  student_id: { type: mongoose.Schema.Types.ObjectId, ref: "Student" },
  university_id: { type: mongoose.Schema.Types.ObjectId, ref: "University" },
  department_id: { type: mongoose.Schema.Types.ObjectId, ref: "Department" },
  kd: { type: String },
  status: { type: String, enum: ["paid","pending","cancelled"] },
}, { timestamps: true });

module.exports = mongoose.model("Invoice", invoiceSchema);
