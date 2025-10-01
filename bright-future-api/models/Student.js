const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  dateOfBirth: {
    type: Date,
    required: true,
  },
  enrollmentDate: {
    type: Date,
    default: Date.now,
  },
  courses: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
  }],
});

studentSchema.methods.getFullName = function() {
  return `${this.firstName} ${this.lastName}`;
};

const Student = mongoose.model("Student", studentSchema);

module.exports = Student;