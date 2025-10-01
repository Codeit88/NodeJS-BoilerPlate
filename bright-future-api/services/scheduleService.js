const Schedule = require("../models/Schedule");

exports.createSchedule = async (data) => {
  const schedule = new Schedule(data);
  return await schedule.save();
};

exports.getSchedules = async () => {
  return await Schedule.find();
};

exports.getScheduleById = async (id) => {
  return await Schedule.findById(id);
};

exports.deleteSchedule = async (id) => {
  const result = await Schedule.findByIdAndDelete(id);
  return result !== null;
};