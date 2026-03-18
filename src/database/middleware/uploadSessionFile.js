import multer from "multer";
import path from "path";
import fs from "fs";

const videoDir = "uploads/videos";
const pdfsDir = "uploads/pdfs";

if (!fs.existsSync(videoDir)) fs.mkdirSync(videoDir, { recursive: true });
if (!fs.existsSync(pdfsDir)) fs.mkdirSync(pdfsDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.mimetype.startsWith("video/")) {
      cb(null, videoDir);
    } else if (file.mimetype === "application/pdf") {
      //application/pdf = pdf
      cb(null, pdfsDir);
    } else {
      cb(new Error("Invalid file type"), null);
    }
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
    cb(null, uniqueName);
  },
});

const fileFilter = (req, file, cb) => {
  const allowedVideoMimes = [
    "video/mp4",
    "video/x-matroska", // x-matroska = mkv
    "video/webm",
  ];
  const allowedPdfMimes = ["application/pdf"];

  if (
    allowedVideoMimes.includes(file.mimetype) ||
    allowedPdfMimes.includes(file.mimetype)
  ) {
    cb(null, true);
  } else {
    cb(new Error("Only mp4, mkv, webm, pdf are allowed"), false);
  }
};

export const uploadSesssionFile = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 500 * 1024 * 124,
  },
});
