const dns = require("node:dns");
dns.setServers(["8.8.8.8"]);

require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const readline = require("readline");

const User = require("../models/User");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question) {
  return new Promise((resolve) => {
    rl.question(question, resolve);
  });
}

function askPassword(question) {
  return new Promise((resolve, reject) => {
    const stdin = process.stdin;
    const stdout = process.stdout;

    if (!stdin.isTTY) {
      reject(new Error("Please run this script in a terminal."));
      return;
    }

    let password = "";

    stdout.write(question);
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding("utf8");

    function handleInput(char) {
      if (char === "\u0003") {
        stdin.setRawMode(false);
        stdin.removeListener("data", handleInput);
        reject(new Error("Account setup cancelled."));
        return;
      }

      if (char === "\r" || char === "\n") {
        stdin.setRawMode(false);
        stdin.removeListener("data", handleInput);
        stdout.write("\n");
        resolve(password);
        return;
      }

      if (char === "\u007f" || char === "\b") {
        password = password.slice(0, -1);
        return;
      }

      if (char >= " ") {
        password += char;
      }
    }

    stdin.on("data", handleInput);
  });
}

async function createInitialUser() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing from .env");
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing from .env");
    }

    await mongoose.connect(process.env.MONGO_URI);

    console.log("\nTaskFlow Initial Account Setup\n");

    const existingUsers = await User.countDocuments();

    if (existingUsers > 0) {
      throw new Error(
        "A TaskFlow account already exists. Initial setup is no longer available."
      );
    }

    const name = (await ask("Enter your full name: ")).trim();
    const email = (await ask("Enter your email: "))
      .trim()
      .toLowerCase();

    const password = await askPassword("Create your password: ");

    if (name.length < 2 || name.length > 60) {
      throw new Error("Name must be between 2 and 60 characters.");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error("Please enter a valid email address.");
    }

    if (password.length < 8 || password.length > 128) {
      throw new Error("Password must be between 8 and 128 characters.");
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    console.log("\nInitial TaskFlow account created successfully.");
    console.log("Account name:", user.name);
    console.log("Account email:", user.email);
    console.log("Your password was securely hashed.");
  } catch (error) {
    console.error("\nAccount setup failed:", error.message);
    process.exitCode = 1;
  } finally {
    rl.close();
    await mongoose.disconnect();
  }
}

createInitialUser();
