import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { user } from "../../database/models/user/user.model.js";

export const allUsers = async (req, res) => {
  let allUsers = await user.find();
  return res.json({ message: "all users information", allUsers });
};

export const userById = async (req, res) => {
  let { id } = req.params;
  let userById = await user.findById(id);
  if (userById) {
    return res.json({ message: "user found", userById });
  } else {
    return res.json({ message: "user not found" });
  }
};

export const banUser = async (req, res) => {
  const { id } = req.params;
  const banUser = await user.findByIdAndUpdate(
    id,
    { isActive: false },
    { new: true },
  );

  if (!banUser) {
    return res.status(404).json({ message: "User not found" });
  } else {
    res.status(200).json({ message: "User banned successfully" });
  }
};

export const unBanUser = async (req, res) => {
  const { id } = req.params;
  const unBanUser = await user.findByIdAndUpdate(
    id,
    { isActive: true },
    { new: true },
  );

  if (!unBanUser) {
    return res.status(404).json({ message: "User not found" });
  } else {
    res.status(200).json({ message: "User unbanned successfully" });
  }
};

export const deleteUser = async (req, res) => {
  const { id } = req.params;
  const deleteUser = await user.findByIdAndDelete(id);
  if (!deleteUser) {
    return res.status(404).json({ message: "User not found" });
  } else {
    res.status(200).json({ message: "User deleted" });
  }
};
