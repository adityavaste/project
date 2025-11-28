import mongoose, { Schema, models } from "mongoose";

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true, // To ensure email is unique
    },
    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

// Always use the **same name and casing** for model and models.[Name]
const User = models.User || mongoose.model("User", userSchema);

export default User;
