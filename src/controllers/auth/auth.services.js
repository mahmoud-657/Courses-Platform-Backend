import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { user } from "../../database/models/user/user.model.js";

export const userSignup = async (req, res) => {
  let { name, email, password, role, cardNumber } = req.body;
  let existUser = await user.findOne({ email });
  if (existUser) {
    return res.json({ message: "email already  exists" });
  }
  let hashedpassword = await bcrypt.hash(password, 10);

  let normalUser = {};
  name ? (normalUser.name = name) : null;
  email ? (normalUser.email = email) : null;
  role ? (normalUser.role = role) : null;
  normalUser.password = hashedpassword;

  if (role == "teacher" && cardNumber) {
    cardNumber ? (normalUser.cardNumber = cardNumber) : null;
  }

  let added = await user.create(normalUser);
  res.json({ message: "User added", added });
};

export const userLogin = async (req, res) => {
  let { email, password } = req.body;

  let existEmail = await user.findOne({ email });
  if (!existEmail) {
    return res.status(404).json({ message: "Email not found" });
  } else {
    let check = await bcrypt.compare(password, existEmail.password);
    if (!check) return res.status(400).json({ message: "Password not match" });
  }

  let signature = "";
  switch (existEmail.role) {
    case "student":
      signature = "look";
      break;
    case "admin":
      signature = "edit";
      break;
    case "teacher":
      signature = "add";
      break;
    default:
      return res.status(401).json({ message: "invalid role" });
  }

  let token = jwt.sign(
    { _id: existEmail._id, role: existEmail.role },
    signature,
    { expiresIn: "7d" },
  );

  res.json({ message: "user login successfully", token });
};
