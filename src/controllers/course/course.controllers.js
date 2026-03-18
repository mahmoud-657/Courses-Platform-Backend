import express from "express";
import { session } from "../../database/models/session/session.model.js";
import { course } from "../../database/models/course/course.model.js";
import { auth, checkRole } from "../../database/middleware/auth.js";
import { uploadSesssionFile } from "../../database/middleware/uploadSessionFile.js";

import {
  searchCourses,
  newCourse,
  courseById,
  editCourse,
  deleteCourse,
  ownCourses,
  addSession,
  courseSessions,
} from "./course.services.js";

const router = express.Router();

router.post("/newCourse", auth, checkRole("teacher"), newCourse);

router.get("/searchCourses", searchCourses);

router.get("/by/:id", courseById);

router.put("/edit/:id", auth, checkRole("teacher"), editCourse);

router.delete("/delete/:id", auth, checkRole("teacher"), deleteCourse);

router.get("/my", auth, checkRole("teacher"), ownCourses);

// sessions

router.post(
  "/:courseId/session",
  auth,
  checkRole("teacher"),
  uploadSesssionFile.single("file"),
  addSession,
);

router.get("/:courseId/session", auth, checkRole("teacher"), courseSessions);

export default router;
