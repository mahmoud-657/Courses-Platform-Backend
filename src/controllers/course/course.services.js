import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { user } from "../../database/models/user/user.model.js";
import { course } from "../../database/models/course/course.model.js";
import { session } from "../../database/models/session/session.model.js";

export const newCourse = async (req, res) => {
  let { title, description, price, category } = req.body;
  let newCourse = await course.create({
    title,
    description,
    price,
    category,
    teacher: req.user._id,
  });
  if (!newCourse) {
    return res.json({ message: "course not added" });
  } else {
    res.json({ message: "course added", newCourse });
  }
};

export const searchCourses = async (req, res) => {
  let { q, category, isFree, page = 1, limit = 10 } = req.query;

  let filter = {};

  if (q) {
    filter.title = { $regex: q, $options: "i" };
  }

  if (category) {
    filter.category = category;
  }

  if (isFree !== undefined) {
    filter.isFree = isFree === "true";
  }

  let skip = (page - 1) * limit;

  let searchCourses = await course
    .find(filter)
    .skip(skip)
    .limit(Number(limit))
    .sort({ createdAt: -1 });

  res.json({
    page: Number(page),
    limit: Number(limit),
    results: searchCourses.length,
    data: searchCourses,
  });
};

export const courseById = async (req, res) => {
  let { id } = req.params;
  let courseById = await course.findById(id).populate("teacher", "name");
  if (courseById) {
    return res.json({ message: "course found", courseById });
  } else {
    return res.json({ message: "course not found" });
  }
};

export const editCourse = async (req, res) => {
  let { id } = req.params;
  let teacherId = req.user._id;
  let { title, description, price } = req.body;

  let courseById = await course.findOneAndUpdate(
    { _id: id, teacher: teacherId },
    { title, description, price },
    { new: true },
  );
  if (!courseById) {
    return res.json({ message: "course not found" });
  } else {
    res.json({ message: "course found", course: courseById });
  }
};

export const deleteCourse = async (req, res) => {
  let { id } = req.params;
  let teacherId = req.user._id;

  let courseById = await course.findOneAndDelete({
    _id: id,
    teacher: teacherId,
  });
  if (!courseById) {
    return res.json({ message: "course not found" });
  } else {
    res.json({ message: "course deleted" });
  }
};

export const ownCourses = async (req, res) => {
  let teacherId = req.user._id;
  let ownCourses = await course.find({ teacher: teacherId });
  if (!ownCourses) {
    res.json({ message: "there is no courses" });
  } else {
    res.json({ message: "courses found", ownCourses });
  }
};

export const addSession = async (req, res) => {
  try {
    const { courseId } = req.params;
    const teacherId = req.user._id;
    const { title, order, contentType, duration, passingScore } = req.body;
    const foundCourse = await course.findOne({
      _id: courseId,
      teacher: teacherId,
    });

    if (!foundCourse) {
      return res.status(404).json({ message: "not allowed" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "Session file is required" });
    }

    const isVideoFile = req.file.mimetype.startsWith("video/");
    const isPdfFile = req.file.mimetype === "application/pdf";

    if (
      (contentType === "video" && !isVideoFile) ||
      (contentType === "pdf" && !isPdfFile)
    ) {
      return res.status(400).json({
        message: "content type not matched to the uploded file",
      });
    }
    const existingOrder = await session.findOne({ course: courseId, order });
    if (existingOrder) {
      return res.status(400).json({ message: "This order already exists" });
    }

    const newSession = await session.create({
      course: courseId,
      title,
      order,
      contentType,
      filePath: req.file.path,
      duration,
      passingScore: passingScore || 70,
    });

    res
      .status(201)
      .json({ message: "session created sussessfully", session: newSession });
  } catch (error) {
    res.json({ message: "something went wrong", error: error.message });
  }
};

export const courseSessions = async (req, res) => {
  try {
    const { courseId } = req.params;
    const teacherId = req.user._id;
    let foundCourse = await course.findOne({
      _id: courseId,
      teacher: teacherId,
    });

    if (!foundCourse) {
      return res.status(404).json({ message: "not found or not allowed" });
    }

    const courseSessions = await session
      .find({ course: courseId })
      .sort({ order: 1 });
    res.status(200).json({ courseSessions });
  } catch (error) {
    res.json({ message: "something went wrong", error: error.message });
  }
};
