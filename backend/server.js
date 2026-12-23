
const dns = require("node:dns");
dns.setServers(["8.8.8.8"]);

require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const helmet = require("helmet");

const Project = require("./models/Project");
const Task = require("./models/Task");
const Activity = require("./models/Activity");

const authRoutes = require("./routes/authRoutes");
const authMiddleware = require("./middleware/authMiddleware");

const app = express();
const PORT = process.env.PORT || 5000;

const priorities = ["High", "Medium", "Low"];
const statuses = ["To Do", "In Progress", "Completed"];

// ===============================
// SECURITY AND MIDDLEWARE
// ===============================

app.set("trust proxy", 1);

app.use(helmet());

// Explicitly allow the local and deployed frontends.
const allowedOrigins = [
  "http://localhost:5173",
  process.env.FRONTEND_URL,
].filter(Boolean);

console.log("Allowed frontend origins:", allowedOrigins);

app.use(
  cors({
    origin: function (origin, callback) {
      // Requests without an Origin header are allowed.
      // This includes direct health checks and server-to-server requests.
      if (!origin) {
        return callback(null, true);
      }

      if (allowedOrigins.includes(origin)) {
        return callback(null, origin);
      }

      console.warn("Blocked CORS origin:", origin);
      return callback(new Error("Origin not allowed by CORS"));
    },
    credentials: true,
    methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Accept", "Authorization"],
  })
);

app.use(express.json());
app.use(cookieParser());

// ===============================
// PUBLIC ROUTES
// ===============================

app.get("/", (req, res) => {
  res.json({
    message: "TaskFlow API is running successfully!",
  });
});

app.get("/api/health", (req, res) => {
  const connected = mongoose.connection.readyState === 1;

  res.status(connected ? 200 : 503).json({
    success: connected,
    status: "Online",
    service: "TaskFlow API",
    database: connected ? "Connected" : "Disconnected",
  });
});

app.use("/api/auth", authRoutes);

// ===============================
// PROTECTED ROUTES
// ===============================

app.use("/api/activities", authMiddleware);
app.use("/api/projects", authMiddleware);
app.use("/api/tasks", authMiddleware);

// ===============================
// ACTIVITY HELPER
// ===============================

async function recordActivity(userId, activityData) {
  try {
    await Activity.create({
      ...activityData,
      userId,
    });
  } catch (error) {
    console.error("Could not save activity:", error.message);
  }
}

// ===============================
// ACTIVITY ROUTES
// ===============================

app.get("/api/activities", async (req, res) => {
  try {
    const activities = await Activity.find({
      userId: req.user.id,
    })
      .sort({ createdAt: -1 })
      .limit(30);

    res.json(activities);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// ===============================
// PROJECT ROUTES
// ===============================

app.get("/api/projects", async (req, res) => {
  try {
    const projects = await Project.find({
      userId: req.user.id,
    }).sort({ id: 1 });

    res.json(projects);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.post("/api/projects", async (req, res) => {
  try {
    const { id, name, description, color } = req.body;

    if (!name || typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        message: "Project name is required.",
      });
    }

    const project = await Project.create({
      id,
      userId: req.user.id,
      name: name.trim(),
      description,
      color,
    });

    await recordActivity(req.user.id, {
      action: "project_created",
      entityType: "project",
      entityId: project.id,
      entityName: project.name,
      message: `Created project "${project.name}".`,
    });

    res.status(201).json(project);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

app.patch("/api/projects/:id", async (req, res) => {
  try {
    const { name, description, color } = req.body;
    const updates = {};

    if (name !== undefined) {
      if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
          message: "Project name cannot be empty.",
        });
      }

      updates.name = name.trim();
    }

    if (description !== undefined) {
      updates.description = description;
    }

    if (color !== undefined) {
      updates.color = color;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "No project information was provided to update.",
      });
    }

    const project = await Project.findOneAndUpdate(
      {
        id: Number(req.params.id),
        userId: req.user.id,
      },
      updates,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!project) {
      return res.status(404).json({
        message: "Project not found.",
      });
    }

    await recordActivity(req.user.id, {
      action: "project_updated",
      entityType: "project",
      entityId: project.id,
      entityName: project.name,
      message: `Updated project "${project.name}".`,
    });

    res.json(project);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

app.delete("/api/projects/:id", async (req, res) => {
  try {
    const project = await Project.findOneAndDelete({
      id: Number(req.params.id),
      userId: req.user.id,
    });

    if (!project) {
      return res.status(404).json({
        message: "Project not found.",
      });
    }

    await Task.deleteMany({
      projectId: project.id,
      userId: req.user.id,
    });

    await recordActivity(req.user.id, {
      action: "project_deleted",
      entityType: "project",
      entityId: project.id,
      entityName: project.name,
      message: `Deleted project "${project.name}" and its associated tasks.`,
    });

    res.json({
      message: "Project and its tasks deleted successfully.",
      projectId: project.id,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// ===============================
// TASK ROUTES
// ===============================

app.get("/api/tasks", async (req, res) => {
  try {
    const tasks = await Task.find({
      userId: req.user.id,
    }).sort({ id: 1 });

    res.json(tasks);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.post("/api/tasks", async (req, res) => {
  try {
    const {
      id,
      title,
      description,
      projectId,
      status,
      priority,
      due,
    } = req.body;

    if (!title || typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        message: "Task title is required.",
      });
    }

    const project = await Project.findOne({
      id: Number(projectId),
      userId: req.user.id,
    });

    if (!project) {
      return res.status(404).json({
        message: "Project not found.",
      });
    }

    const selectedPriority = priority || "Medium";

    if (!priorities.includes(selectedPriority)) {
      return res.status(400).json({
        message: "Priority must be High, Medium or Low.",
      });
    }

    if (status && !statuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid task status.",
      });
    }

    const task = await Task.create({
      id,
      userId: req.user.id,
      title: title.trim(),
      description: description || "",
      projectId: Number(projectId),
      status: status || "To Do",
      priority: selectedPriority,
      due: due || "",
    });

    await recordActivity(req.user.id, {
      action: "task_created",
      entityType: "task",
      entityId: task.id,
      entityName: task.title,
      message: `Created task "${task.title}".`,
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

app.patch("/api/tasks/:id", async (req, res) => {
  try {
    const {
      title,
      description,
      projectId,
      status,
      priority,
      due,
    } = req.body;

    const updates = {};

    if (title !== undefined) {
      if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
          message: "Task title cannot be empty.",
        });
      }

      updates.title = title.trim();
    }

    if (description !== undefined) {
      if (typeof description !== "string") {
        return res.status(400).json({
          message: "Task description must be text.",
        });
      }

      updates.description = description.trim();
    }

    if (projectId !== undefined) {
      const project = await Project.findOne({
        id: Number(projectId),
        userId: req.user.id,
      });

      if (!project) {
        return res.status(404).json({
          message: "Project not found.",
        });
      }

      updates.projectId = Number(projectId);
    }

    if (status !== undefined) {
      if (!statuses.includes(status)) {
        return res.status(400).json({
          message: "Invalid task status.",
        });
      }

      updates.status = status;
    }

    if (priority !== undefined) {
      if (!priorities.includes(priority)) {
        return res.status(400).json({
          message: "Priority must be High, Medium or Low.",
        });
      }

      updates.priority = priority;
    }

    if (due !== undefined) {
      updates.due = due;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "No task information was provided to update.",
      });
    }

    const existingTask = await Task.findOne({
      id: Number(req.params.id),
      userId: req.user.id,
    });

    if (!existingTask) {
      return res.status(404).json({
        message: "Task not found.",
      });
    }

    const previousStatus = existingTask.status;

    const task = await Task.findOneAndUpdate(
      {
        id: Number(req.params.id),
        userId: req.user.id,
      },
      updates,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found.",
      });
    }

    if (status !== undefined && previousStatus !== task.status) {
      const completed = task.status === "Completed";

      await recordActivity(req.user.id, {
        action: completed
          ? "task_completed"
          : "task_status_changed",
        entityType: "task",
        entityId: task.id,
        entityName: task.title,
        message: completed
          ? `Completed task "${task.title}".`
          : `Changed "${task.title}" from ${previousStatus} to ${task.status}.`,
      });
    } else {
      await recordActivity(req.user.id, {
        action: "task_updated",
        entityType: "task",
        entityId: task.id,
        entityName: task.title,
        message: `Updated task "${task.title}".`,
      });
    }

    res.json(task);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

app.delete("/api/tasks/:id", async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      id: Number(req.params.id),
      userId: req.user.id,
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found.",
      });
    }

    await recordActivity(req.user.id, {
      action: "task_deleted",
      entityType: "task",
      entityId: task.id,
      entityName: task.title,
      message: `Deleted task "${task.title}".`,
    });

    res.json({
      message: "Task deleted successfully.",
      taskId: task.id,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// ===============================
// START SERVER
// ===============================

async function startServer() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing from environment variables.");
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing from environment variables.");
    }

    if (
      process.env.NODE_ENV === "production" &&
      !process.env.FRONTEND_URL
    ) {
      throw new Error(
        "FRONTEND_URL is missing from production environment variables."
      );
    }

    console.log("Production frontend URL:", process.env.FRONTEND_URL || "Not set");

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully");

    app.listen(PORT, () => {
      console.log(`TaskFlow backend running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start backend:", error.message);
    process.exit(1);
  }
}

startServer();
