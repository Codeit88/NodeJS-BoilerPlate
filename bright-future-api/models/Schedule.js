const mongoose = require("mongoose");

const scheduleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  startTime: {
    type: Date,
    required: true,
  },
  endTime: {
    type: Date,
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  schedule_for_type: { 
    type: String, 
    required: true, 
    enum: ["Class","University"] 
  },
  schedule_for_id: { 
    type: mongoose.Schema.Types.ObjectId, 
    required: true 
  },
  type: { 
    type: String, 
    required: true, 
    enum: ["webinar","session"] 
  },
}, { timestamps: true });

const Schedule = mongoose.model("Schedule", scheduleSchema);

module.exports = Schedule;