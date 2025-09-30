const User = require("../models/User");

exports.createUser = async (userData) => {
  return await User.create(userData);
};

exports.getUsers = async () => {
  return await User.find();
};

exports.getUserById = async (id) => {
  return await User.findById(id);
};

exports.deleteUser = async (id) => {
  return await User.findByIdAndDelete(id);
};
