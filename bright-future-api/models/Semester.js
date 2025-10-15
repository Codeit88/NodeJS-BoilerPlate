const mongoose = require("mongoose");

const semesterSchema = new mongoose.Schema({
  number: { type: Number, required: true },
  university_id: { type: mongoose.Schema.Types.ObjectId, ref: "University" },
  department_id: { type: mongoose.Schema.Types.ObjectId, ref: "Department" },
  start_date: { type: Date },
  instalment_plan_id: { type: mongoose.Schema.Types.ObjectId, ref: "Instalment" },
  courses: [{ type: mongoose.Schema.Types.ObjectId, ref: "Course" }],
}, { timestamps: true });

module.exports = mongoose.model("Semester", semesterSchema);
