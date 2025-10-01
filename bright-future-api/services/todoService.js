const Todo = require("../models/Todo");

exports.createTodo = async (todoData) => {
  const todo = new Todo(todoData);
  await todo.save();
  return todo;
};

exports.getTodos = async () => {
  return await Todo.find();
};

exports.getTodoById = async (id) => {
  return await Todo.findById(id);
};

exports.deleteTodo = async (id) => {
  const result = await Todo.findByIdAndDelete(id);
  return result !== null;
};