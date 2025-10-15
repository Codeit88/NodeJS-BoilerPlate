const mongoose = require("mongoose");

const departmentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  description: {
    type: String,
    required: false,
  },
  university_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "University",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

departmentSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  next();
});

const Department = mongoose.model("Department", departmentSchema);

module.exports = Department;