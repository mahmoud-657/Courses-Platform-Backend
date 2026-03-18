import mongoose from "mongoose";

const enrollmentSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "course",
      required: true,
    },
    completedSessions: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Session",
      required: true,
    },
  },
  { timestamps: true },
);
//هنا بيقول مينفعش نفس الطالب يسجل فالكورس مرتين
enrollmentSchema.index({ student: 1, course: 1 }, { unique: true });

export const enrollment = mongoose.model("enrollment", enrollmentSchema);
