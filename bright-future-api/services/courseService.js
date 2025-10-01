const Course = require("../models/Course");

exports.createCourse = async (courseData) => {
  const course = new Course(courseData);
  return await course.save();
};

exports.getCourses = async () => {
  return await Course.find();
};

exports.getCourseById = async (id) => {
  return await Course.findById(id);
};

exports.deleteCourse = async (id) => {
  const result = await Course.findByIdAndDelete(id);
  return result !== null;
};