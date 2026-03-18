import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema(
  {
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "course",
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    order: {
      type: Number,
      required: true,
      min: 1,
    },
    contentType: {
      type: String,
      enum: ["video", "pdf"],
      required: true,
    },
    filePath: {
      type: String,
      required: true,
    },
    duration: {
      type: Number,
    },
    passingScore: {
      type: Number,
      default: 70,
    },
  },
  { timestamps: true },
);
sessionSchema.index({ course: 1, order: 1 }, { unique: true });
export const session = mongoose.model("session", sessionSchema);
