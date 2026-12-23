
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const rateLimit = require("express-rate-limit");
const { z } = require("zod");

const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Registration validation
const registerSchema = z.object({
  name: z.string().trim().min(2).max(60),
  email: z.string().trim().email().max(254),
  password: z.string().min(8).max(128),
});

// Login validation
const loginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(128),
});

// Limit repeated login and registration attempts
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    message: "Too many attempts. Please try again later.",
  },
});

// Create authentication token
function createToken(userId) {
  return jwt.sign(
    { userId },
    process.env.JWT_SECRET,
    { expiresIn: "8h" }
  );
}

// Set secure login cookie
function setAuthCookie(res, token) {
  res.cookie("taskflowToken", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 8 * 60 * 60 * 1000,
    path: "/",
  });
}

// ===============================
// REGISTER
// ===============================

router.post("/register", authLimiter, async (req, res) => {
  try {
    // Registration stays disabled until existing data
    // has been successfully assigned to the first account.
    const migrationCompleted = await User.exists({
      legacyDataMigrated: true,
    });

    if (!migrationCompleted) {
      return res.status(503).json({
        message: "Registration is temporarily unavailable.",
      });
    }

    const result = registerSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        message:
          "Please provide a valid name, email and password of at least 8 characters.",
      });
    }

    const { name, email, password } = result.data;
    const normalizedEmail = email.toLowerCase();

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        message: "An account with this email already exists.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      name,
      email: normalizedEmail,
      password: hashedPassword,
    });

    const token = createToken(user._id.toString());

    setAuthCookie(res, token);

    return res.status(201).json({
      message: "Account created successfully.",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "An account with this email already exists.",
      });
    }

    console.error("Registration error:", error.message);

    return res.status(500).json({
      message: "Unable to create your account. Please try again.",
    });
  }
});

// ===============================
// LOGIN
// ===============================

router.post("/login", authLimiter, async (req, res) => {
  try {
    const result = loginSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        message: "Please enter a valid email and password.",
      });
    }

    const { email, password } = result.data;

    const user = await User.findOne({
      email: email.toLowerCase(),
    }).select("+password");

    if (!user) {
      return res.status(401).json({
        message: "Incorrect email or password.",
      });
    }

    const passwordMatches = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatches) {
      return res.status(401).json({
        message: "Incorrect email or password.",
      });
    }

    const token = createToken(user._id.toString());

    setAuthCookie(res, token);

    return res.json({
      message: "Login successful.",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Login error:", error.message);

    return res.status(500).json({
      message: "Unable to log in. Please try again.",
    });
  }
});

// ===============================
// CHECK AUTHENTICATED USER
// ===============================

router.get("/me", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select(
      "name email"
    );

    if (!user) {
      return res.status(401).json({
        message: "User account not found.",
      });
    }

    return res.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: "Unable to retrieve your account.",
    });
  }
});

// ===============================
// LOGOUT
// ===============================

router.post("/logout", (req, res) => {
  res.clearCookie("taskflowToken", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });

  return res.json({
    message: "Logged out successfully.",
  });
});

module.exports = router;
