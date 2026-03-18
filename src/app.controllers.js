import express from "express";
import { databaseConnection } from "./database/connection.js";
import authRouter from "./controllers/auth/auth.controllers.js";
import userRouter from "./controllers/user/user.controllers.js";
import courseRouter from "./controllers/course/course.controllers.js";
import sessionRouter from "./controllers/sessions/sessions.controllers.js";
export const bootstrap = () => {
  const app = express("");

  app.use(express.json());
  app.use("/auth", authRouter);
  app.use("/users", userRouter);
  app.use("/course", courseRouter);
  app.use("/session", sessionRouter);

  databaseConnection();
  app.listen(3000, () => {
    console.log("runing on port 3000");
  });
};
