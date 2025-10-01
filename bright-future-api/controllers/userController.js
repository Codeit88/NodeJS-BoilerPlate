// filepath: /bright-future-api/bright-future-api/controllers/userController.js
const userService = require("../services/userService");
const validationService = require("../services/validationService");
const responseService = require("../services/responseService");

exports.createUser = async (req, res, next) => {
  const { isValid, errors } = validationService.validateUser(req.body);
  if (!isValid) return responseService.error(res, errors.join(", "), 422);
  try {
    const user = await userService.createUser(req.body);
    return responseService.success(res, user, 201);
  } catch (err) {
    next(err);
  }
};

exports.getUsers = async (req, res, next) => {
  try {
    const users = await userService.getUsers();
    return responseService.success(res, users);
  } catch (err) {
    next(err);
  }
};

exports.getUserById = async (req, res, next) => {
  try {
    const user = await userService.getUserById(req.params.id);
    if (!user) return responseService.error(res, "User not found", 404);
    return responseService.success(res, user);
  } catch (err) {
    next(err);
  }
};

exports.deleteUser = async (req, res, next) => {
  try {
    const deleted = await userService.deleteUser(req.params.id);
    if (!deleted) return responseService.error(res, "User not found", 404);
    return responseService.success(res, { message: "User deleted" });
  } catch (err) {
    next(err);
  }
};