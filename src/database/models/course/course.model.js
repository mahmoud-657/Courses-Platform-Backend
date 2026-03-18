import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    teacher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
    },
    title: {
      type: String,
    },
    description: {
      type: String,
    },
    price: {
      type: Number,
      default: 0,
      min: 0,
    },
    thumbnail: {
      type: String,
    },
    category: {
      type: String,
    },
  },
  { timestamps: true },
);

export const course = mongoose.model("course", courseSchema);
