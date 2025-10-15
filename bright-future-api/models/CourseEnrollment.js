const mongoose = require("mongoose");

const courseEnrollmentSchema = new mongoose.Schema({
  student_id: { type: mongoose.Schema.Types.ObjectId, ref: "Student" },
  course_id: { type: mongoose.Schema.Types.ObjectId, ref: "Course" },
  enrolled_at: { type: Date },
  status: { type: String, default: "active" },
}, { timestamps: true });

module.exports = mongoose.model("CourseEnrollment", courseEnrollmentSchema);
