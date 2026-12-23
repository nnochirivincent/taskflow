
const dns = require("node:dns");
dns.setServers(["8.8.8.8"]);

require("dotenv").config();

const mongoose = require("mongoose");

const User = require("../models/User");
const Project = require("../models/Project");
const Task = require("../models/Task");
const Activity = require("../models/Activity");

async function migrateExistingData() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing from .env");
    }

    const ownerEmail = process.env.MIGRATION_OWNER_EMAIL
      ?.trim()
      .toLowerCase();

    if (!ownerEmail) {
      throw new Error("MIGRATION_OWNER_EMAIL is missing from .env");
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing from .env");
    }

    await mongoose.connect(process.env.MONGO_URI);

    console.log("Connected to MongoDB.");

    const user = await User.findOne({ email: ownerEmail });

    if (!user) {
      throw new Error(
        "The designated TaskFlow account does not exist."
      );
    }

    const models = [
      { name: "Projects", model: Project },
      { name: "Tasks", model: Task },
      { name: "Activities", model: Activity },
    ];

    // Stop if any record belongs to another account.
    for (const item of models) {
      const conflictingRecord = await item.model.exists({
        userId: {
          $exists: true,
          $nin: [null, user._id],
        },
      });

      if (conflictingRecord) {
        throw new Error(
          `${item.name} contain records owned by another account. Migration stopped.`
        );
      }
    }

    // Assign records that do not yet have an owner.
    for (const item of models) {
      const result = await item.model.updateMany(
        {
          $or: [
            { userId: { $exists: false } },
            { userId: null },
          ],
        },
        {
          $set: { userId: user._id },
        }
      );

      console.log(
        `${item.name}: ${result.modifiedCount} records assigned.`
      );
    }

    // Verify that no unowned records remain.
    for (const item of models) {
      const remaining = await item.model.countDocuments({
        $or: [
          { userId: { $exists: false } },
          { userId: null },
        ],
      });

      if (remaining > 0) {
        throw new Error(
          `${item.name} still contains unowned records.`
        );
      }
    }

    // Record successful migration on the first account.
    await User.updateOne(
      { _id: user._id },
      { $set: { legacyDataMigrated: true } }
    );

    const verifiedUser = await User.findById(user._id);

    if (!verifiedUser || verifiedUser.legacyDataMigrated !== true) {
      throw new Error(
        "Could not verify migration completion."
      );
    }

    console.log(
      "Migration completion successfully recorded."
    );

    console.log(
      "TaskFlow data migration completed successfully."
    );
  } catch (error) {
    console.error("Migration failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

migrateExistingData();
