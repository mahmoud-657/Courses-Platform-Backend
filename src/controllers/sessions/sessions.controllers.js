import express from "express";
import { session } from "../../database/models/session/session.model.js";
import { course } from "../../database/models/course/course.model.js";
import { auth, checkRole } from "../../database/middleware/auth.js";
import { uploadSesssionFile } from "../../database/middleware/uploadSessionFile.js";
import {
  deleteSession,
  editSession,
  getSessionById,
} from "./sessions.services.js";

// uploadSesssionFile.single("file")

const router = express.Router();

router.get("/:id", getSessionById);

router.put(
  "/edit/:id",
  auth,
  uploadSesssionFile.single("file"),
  checkRole("teacher"),
  editSession,
);

router.delete("/delete/:id", auth, checkRole("teacher"), deleteSession);

// router.get("/:id/stream", streamVideo);

// router.get("/:id/pdf", downloadPdf);

export default router;
