

import jwt from "jsonwebtoken";

import { error } from "../utils/response.js";
import User from "../models/userModel.js";

export const protect = async (req, res, next) => {
  try {
    
    
    
    const token = req.cookies.token;

    
    
    
    if (!token) {
      return error(res, "Unauthorized access, token missing", 401);
    }

    
    
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    
    
    
    const user = await User.findById(decoded.id).select("-password");

    
    
    
    if (!user) {
      return error(res, "User not found", 404);
    }

    
    
    
    req.user = user;

    
    
    
    next();
  } catch (err) {
    
    
    
    return error(res, "Invalid or expired token", 401);
  }
};