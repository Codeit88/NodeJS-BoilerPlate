const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: false,
  },
  completed: {
    type: Boolean,
    default: false,
  },
  dueDate: {
    type: Date,
    required: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
  deleted_at: {
    type: Date,
  },
});

todoSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  next();
});

const Todo = mongoose.model("Todo", todoSchema);

module.exports = Todo;