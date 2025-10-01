const University = require("../models/University");

exports.createUniversity = async (data) => {
  const university = new University(data);
  return await university.save();
};

exports.getUniversities = async () => {
  return await University.find();
};

exports.getUniversityById = async (id) => {
  return await University.findById(id);
};

exports.updateUniversity = async (id, data) => {
  return await University.findByIdAndUpdate(id, data, { new: true });
};

exports.deleteUniversity = async (id) => {
  return await University.findByIdAndDelete(id);
};