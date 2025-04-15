import mongoose from "mongoose";
import { asyncHandler } from "../utils/anync-handler.js";

const regiterUser = asyncHandler(async (req, res) => {
  const { email, username, password, role } = req.body;

  const user = await mongoose.model("User").create({
    email,
    username,
    password,
    role,
  });

  res.status(201).json({
    message: "User created successfully",
    user,
  });
});

export { regiterUser };
