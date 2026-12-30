import mongoose from "mongoose";

const achievementSchema = new mongoose.Schema(
  {
    order: { type: Number, required: true },
    indexLabel: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
  },
  { timestamps: true }
);

export const Achievement = mongoose.model("Achievement", achievementSchema);
