import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    order: { type: Number, required: true },
    slotLabel: { type: String, required: true },
    glyph: { type: String, required: true },
    visualTheme: {
      type: String,
      enum: ["mern", "ai", "iot", "hybrid"],
      default: "mern",
    },
    categories: [
      {
        type: String,
        enum: ["mern", "ai", "iot"],
        required: true,
      },
    ],
    categoryLabel: { type: String, required: true },
    statusLabel: { type: String, default: "READY TO ADD" },
    title: { type: String, required: true },
    description: { type: String, required: true },
    techStack: [{ type: String }],
    liveUrl: { type: String, default: "" },
    repoUrl: { type: String, default: "" },
    primaryLinkLabel: { type: String, default: "Live Demo [URL]" },
    secondaryLinkLabel: { type: String, default: "GitHub [Repo]" },
  },
  { timestamps: true }
);

export const Project = mongoose.model("Project", projectSchema);
