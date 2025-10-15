const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  credits: {
    type: Number,
    required: true,
  },
  department: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Department",
    required: true,
  },
  subjects: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Subject",
  }],
  university_id: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "University" 
  },
  mode: { 
    type: String 
  },
  code: { 
    type: String 
  },
  instructor_id: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User" 
  },
  online_price: { 
    type: Number 
  },
  in_person_price: { 
    type: Number 
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Course = mongoose.model("Course", courseSchema);

module.exports = Course;