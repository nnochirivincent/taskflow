
const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    index: true,
  },

  action: {
    type: String,
    required: true,
  },

  entityType: {
    type: String,
    enum: ["project", "task"],
    required: true,
  },

  entityId: {
    type: Number,
    required: true,
  },

  entityName: {
    type: String,
    required: true,
  },

  message: {
    type: String,
    required: true,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Activity", activitySchema);
