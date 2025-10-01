const Subject = require("../models/Subject");

exports.createSubject = async (subjectData) => {
  const subject = new Subject(subjectData);
  return await subject.save();
};

exports.getSubjects = async () => {
  return await Subject.find();
};

exports.getSubjectById = async (id) => {
  return await Subject.findById(id);
};

exports.updateSubject = async (id, subjectData) => {
  return await Subject.findByIdAndUpdate(id, subjectData, { new: true });
};

exports.deleteSubject = async (id) => {
  return await Subject.findByIdAndDelete(id);
};