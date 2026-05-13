

import bcrypt from "bcrypt";
import generateToken from "../utils/generateToken.js";
import { error, success } from "../utils/response.js";
import User from "../models/userModel.js";

export const registerUser = async (req, res) => {
  try {
    
    
    
    const { name, email, password } = req.body;

    
    
    
    if (!name || !email || !password) {
      return error(res, "All fields are required", 400);
    }

    if (password.length < 6) {
      return error(res, "Password must be at least 6 characters", 400);
    }

    
    
    
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return error(res, "User already exists", 400);
    }

    
    
    
    const hashedPassword = await bcrypt.hash(password, 10);

    
    
    
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    
    
    
    return success(
      res,
      {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      "User registered successfully",
    );
  } catch (err) {
    
    
    
    return error(res, err.message, 500);
  }
};

export const loginUser = async (req, res) => {
  try {
    
    
    
    const { email, password } = req.body;

    
    
    
    if (!email || !password) {
      return error(res, "Email and password are required", 400);
    }

    
    
    
    const user = await User.findOne({ email });

    if (!user) {
      return error(res, "Invalid credentials", 401);
    }

    
    
    
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return error(res, "Invalid credentials", 401);
    }

    
    
    
    const token = generateToken(user._id);

    
    
    
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite:
        process.env.NODE_ENV === "production"
          ? "None"
          : "Lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    
    
    
    return success(
      res,
      {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      "Login successful",
    );
  } catch (err) {
    
    
    
    return error(res, err.message, 500);
  }
};

export const logoutUser = async (req, res) => {
  try {
    
    
    
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    
    
    
    return success(res, null, "Logged out successfully");
  } catch (err) {
    
    
    
    return error(res, err.message, 500);
  }
};

export const getProfile = async (req, res) => {
  try {
    
    
    
    return success(res, req.user, "Profile fetched successfully");
  } catch (err) {
    
    
    
    return error(res, err.message, 500);
  }
};