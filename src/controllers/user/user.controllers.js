import express from "express";
import {
  allUsers,
  banUser,
  deleteUser,
  unBanUser,
  userById,
} from "./user.services.js";
import { auth, checkRole } from "../../database/middleware/auth.js";

const router = express.Router();

router.get("/all", auth, checkRole("admin"), allUsers);
router.get("/by/:id", auth, checkRole("admin"), userById);
router.patch("/ban/:id", auth, checkRole("admin"), banUser);
router.patch("/unban/:id", auth, checkRole("admin"), unBanUser);
router.delete("/delete/:id", auth, checkRole("admin"), deleteUser);

export default router;
