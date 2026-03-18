import mongoose from "mongoose";
import jwt from "jsonwebtoken";

export const auth = (req, res, next) => {
  try {
    let { authorization } = req.headers;
    if (!authorization) {
      return res.status(401).json({ message: "No token provided" });
    }

    let [bearer, token] = authorization.split(" ");

    if (!bearer || !token) {
      return res.status(400).json({ message: "wrong Authorization format" }); // 400 Bad Request
    }

    let signature = "";
    switch (bearer) {
      case "user":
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

    let decode = jwt.verify(token, signature);
    req.user = decode;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

export const newToken = (login) => {
  let signature = "";
  switch (login.role) {
    case "member":
      signature = "look";
      break;
    case "admin":
      signature = "edit";
      break;
    case "teacher":
      signature = "add";
      break;
    default:
      throw new Error("Invalid role");
  }
  let token = jwt.sign({ id: login._id, role: login.role }, signature);
  return { token };
};

export const checkRole = (role) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: "No user found" });
    }

    if (req.user.role !== role) {
      return res.status(403).json({ message: "Access denied" });
    }

    next();
  };
};
