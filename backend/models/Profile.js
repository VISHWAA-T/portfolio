import mongoose from "mongoose";

const dossierItemSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    value: { type: String, required: true, trim: true },
    isLive: { type: Boolean, default: false },
  },
  { _id: false }
);

const pillarSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, enum: ["mern", "ai", "iot", "dsa"] },
    index: { type: String, required: true },
    label: { type: String, required: true },
    code: { type: String, required: true },
    modeLabel: { type: String, required: true },
    modeDesc: { type: String, required: true },
  },
  { _id: false }
);

const profileSchema = new mongoose.Schema(
  {
    slug: { type: String, default: "primary", unique: true },
    brandName: { type: String, required: true, trim: true },
    statusText: { type: String, required: true, trim: true },
    greetingPrefix: { type: String, required: true, trim: true },
    displayName: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    tagline: { type: String, required: true, trim: true },
    bioParagraphs: [{ type: String, required: true }],
    aboutStatement: { type: String, required: true },
    aboutSecondary: { type: String, required: true },
    email: { type: String, required: true, trim: true },
    socials: {
      github: { type: String, default: "" },
      linkedin: { type: String, default: "" },
    },
    educationSummary: { type: String, required: true },
    pillars: [pillarSchema],
    dossier: [dossierItemSchema],
  },
  { timestamps: true }
);

export const Profile = mongoose.model("Profile", profileSchema);
