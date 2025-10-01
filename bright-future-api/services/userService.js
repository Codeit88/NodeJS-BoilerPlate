const User = require("../models/User");

exports.createUser = async (userData) => {
  const user = new User(userData);
  return await user.save();
};

exports.getUsers = async () => {
  return await User.find();
};

exports.getUserById = async (id) => {
  return await User.findById(id);
};

exports.deleteUser = async (id) => {
  const result = await User.findByIdAndDelete(id);
  return result !== null;
};