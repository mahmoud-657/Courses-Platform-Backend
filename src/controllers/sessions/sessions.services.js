import { session } from "../../database/models/session/session.model.js";
import { course } from "../../database/models/course/course.model.js";
import fs from "fs";

export const getSessionById = async (req, res) => {
  try {
    let { id } = req.params;
    let getSession = await session.findById(id).populate("course", "title");
    if (!getSession) {
      return res.status(404).json({ message: "session not found" });
    }
    return res.status(200).json({ session: getSession });
  } catch (error) {
    res.json({ message: "something went wrong", error: error.message });
  }
};

export const editSession = async (req, res) => {
  try {
    const { id } = req.params;

    const foundSession = await session.findById(id);
    if (!foundSession) {
      return res.status(404).json({ message: "session not found" });
    }

    const foundCourse = await course.findOne({
      _id: foundSession.course,
      teacher: req.user._id,
    });

    if (!foundCourse) {
      return res.status(403).json({ message: "not allowed" });
    }

    const updatedSession = await session.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    return res.status(200).json({
      message: "session updated successfully",
      session: updatedSession,
    });
  } catch (error) {
    return res.status(500).json({
      message: "something went wrong",
      error: error.message,
    });
  }
};

export const deleteSession = async (req, res) => {
  try {
    let { id } = req.params;

    let foundSession = await session.findById(id);
    if (!foundSession) {
      return res.status(404).json({ message: "session not found" });
    }

    const foundCourse = await course.findOne({
      _id: foundSession.course,
      teacher: req.user._id,
    });

    if (!foundCourse) {
      return res.status(403).json({ message: "not allowed" });
    }
    // بشوف السيشن ليها مسار محفوظ  foundSession.filePath
    // بيشوف هل موجود فعلا عالجهاز او ممكن يكون اتحذف يدوى fs.existsSync(foundSession.filePath)
    if (foundSession.filePath && fs.existsSync(foundSession.filePath)) {
      fs.unlinkSync(foundSession.filePath); //هنا بتحذف الملف من الهارد
    }
    await foundSession.deleteOne(); //هنا بقى بعد ما حذفنا الملفات من الجهاز ف هنحذف السيشن من الداتا بيز
    //

    return res.status(200).json({ message: "session deleted" });
  } catch (error) {
    res.json({ message: "something went wrong", error: error.message });
  }
};
