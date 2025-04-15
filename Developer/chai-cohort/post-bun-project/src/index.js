import dotenv from "dotenv";
import app from "./app";
import connectDB from "./db/index.js";

dotenv.config({
  path: "./.env",
});

const PORT = process.env.PORT || 4000;

connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`Server is running on port ${PORT} 🚀`));
  })
  .catch((err) => {
    console.log(err, "MongoDB connection error");
    process.exit(1);
  });
