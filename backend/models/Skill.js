import mongoose from "mongoose";

const skillSchema = new mongoose.Schema(
  {
    order: { type: Number, required: true },
    indexLabel: { type: String, required: true },
    tag: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    items: [{ type: String, required: true }],
  },
  { timestamps: true }
);

export const Skill = mongoose.model("Skill", skillSchema);
