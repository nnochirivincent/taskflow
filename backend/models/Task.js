
const mongoose = require("mongoose");

const priorities = ["High", "Medium", "Low"];
const statuses = ["To Do", "In Progress", "Completed"];

const taskSchema = new mongoose.Schema({
  id: {
    type: Number,
    required: true,
    unique: true,
  },

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    index: true,
  },

  title: {
    type: String,
    required: true,
    trim: true,
  },

  description: {
    type: String,
    default: "",
    trim: true,
  },

  projectId: {
    type: Number,
    required: true,
  },

  status: {
    type: String,
    enum: statuses,
    default: "To Do",
  },

  priority: {
    type: String,
    enum: priorities,
    default: "Medium",
  },

  due: {
    type: String,
    default: "",
  },
});

module.exports = mongoose.model("Task", taskSchema);
