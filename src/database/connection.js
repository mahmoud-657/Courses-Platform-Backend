import mongoose from "mongoose";

export const databaseConnection = () => {
  mongoose
    .connect(
      "mongodb+srv://hoda657657_db_user:Jdxj1tHRkJ9Wm1fi@cluster0.wifn3qs.mongodb.net/platform",
    )

    .then(() => {
      console.log("DB connected");
    })
    .catch((err) => {
      console.log("DB error", err);
    });
};
