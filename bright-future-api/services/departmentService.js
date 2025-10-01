const Department = require("../models/Department");

exports.createDepartment = async (data) => {
  const department = new Department(data);
  return await department.save();
};

exports.getDepartments = async () => {
  return await Department.find();
};

exports.getDepartmentById = async (id) => {
  return await Department.findById(id);
};

exports.deleteDepartment = async (id) => {
  const result = await Department.findByIdAndDelete(id);
  return result !== null;
};