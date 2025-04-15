import mongoose, { Schema } from "mongoose";

const projectScheme = new Schema(
  {
    name: {
      type: String,
      requires: true,
      unique: true,
      trim: true,
    },
    description: {
      type: String,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

export const Project = mongoose.model("Project", projectScheme);
