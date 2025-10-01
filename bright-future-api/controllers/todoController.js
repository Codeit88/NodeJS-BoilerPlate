const todoService = require("../services/todoService");
const validationService = require("../services/validationService");
const responseService = require("../services/responseService");

exports.createTodo = async (req, res, next) => {
  const { isValid, errors } = validationService.validateTodo(req.body);
  if (!isValid) return responseService.error(res, errors.join(", "), 422);
  try {
    const todo = await todoService.createTodo(req.body);
    return responseService.success(res, todo, 201);
  } catch (err) {
    next(err);
  }
};

exports.getTodos = async (req, res, next) => {
  try {
    const todos = await todoService.getTodos();
    return responseService.success(res, todos);
  } catch (err) {
    next(err);
  }
};

exports.getTodoById = async (req, res, next) => {
  try {
    const todo = await todoService.getTodoById(req.params.id);
    if (!todo) return responseService.error(res, "Todo not found", 404);
    return responseService.success(res, todo);
  } catch (err) {
    next(err);
  }
};

exports.deleteTodo = async (req, res, next) => {
  try {
    const deleted = await todoService.deleteTodo(req.params.id);
    if (!deleted) return responseService.error(res, "Todo not found", 404);
    return responseService.success(res, { message: "Todo deleted" });
  } catch (err) {
    next(err);
  }
};