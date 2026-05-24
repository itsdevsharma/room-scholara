import mongoose, { Schema } from "mongoose";

const BlogSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    description: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    featuredImage: { type: String, required: true, trim: true },
    language: { type: String, enum: ["en", "zh"], required: true },
    status: { type: String, enum: ["draft", "published"], default: "draft" },
    createdAt: { type: Date, default: Date.now }
  },
  { versionKey: false }
);

export const BlogModel = mongoose.models.Blog || mongoose.model("Blog", BlogSchema);
