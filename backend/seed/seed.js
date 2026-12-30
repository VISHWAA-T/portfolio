import dotenv from "dotenv";
import mongoose from "mongoose";
import { Profile } from "../models/Profile.js";
import { Skill } from "../models/Skill.js";
import { Project } from "../models/Project.js";
import { Experience } from "../models/Experience.js";
import { Achievement } from "../models/Achievement.js";
import { portfolioSeedData } from "./portfolioData.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/vishwaa_portfolio";

async function seed() {
  try {
    mongoose.set("strictQuery", true);
    await mongoose.connect(MONGO_URI);
    console.log(`[seed] Connected to MongoDB: ${mongoose.connection.host}`);

    await Profile.findOneAndUpdate(
      { slug: "primary" },
      portfolioSeedData.profile,
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    await Skill.deleteMany({});
    await Skill.insertMany(portfolioSeedData.skills);

    await Project.deleteMany({});
    await Project.insertMany(portfolioSeedData.projects);

    await Experience.deleteMany({});
    await Experience.insertMany(portfolioSeedData.experiences);

    await Achievement.deleteMany({});
    await Achievement.insertMany(portfolioSeedData.achievements);

    console.log("[seed] Portfolio database seeded successfully.");
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("[seed] Failed to seed database:", error.message);
    process.exit(1);
  }
}

seed();
