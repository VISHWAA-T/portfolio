import mongoose from "mongoose";

const experienceSchema = new mongoose.Schema(
  {
    order: { type: Number, required: true },
    period: { type: String, required: true },
    badge: { type: String, required: true },
    title: { type: String, required: true },
    organization: { type: String, default: "" },
    description: { type: String, required: true },
  },
  { timestamps: true }
);

export const Experience = mongoose.model("Experience", experienceSchema);
