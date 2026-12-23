
const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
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

  name: {
    type: String,
    required: true,
    trim: true,
  },

  description: {
    type: String,
    default: "",
  },

  color: {
    type: String,
    default: "#6366f1",
  },
});

module.exports = mongoose.model("Project", projectSchema);
