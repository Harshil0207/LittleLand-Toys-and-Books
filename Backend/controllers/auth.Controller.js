import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.model.js";
import { ErrorResponse } from "../utils/errorHandler.js";

const signToken = (payload) => jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE || "7d" });

export const register = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) return next(new ErrorResponse("Missing fields", 400));
    const existing = await User.findOne({ username });
    if (existing) return next(new ErrorResponse("Username already registered", 409));
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ username, password: hashed });
    res.status(201).json({ success: true, data: { _id: user._id, username: user.username } });
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) return next(new ErrorResponse("Missing fields", 400));
    const user = await User.findOne({ username });
    if (!user) return next(new ErrorResponse("Invalid credentials", 401));
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return next(new ErrorResponse("Invalid credentials", 401));
    const token = signToken({ sub: user._id.toString() });
    res.json({ success: true, data: { token } });
  } catch (err) {
    next(err);
  }
};

export const logout = async (_req, res) => {
  res.json({ success: true, message: "Logged out" });
};

export const me = async (req, res, next) => {
  try {
    const userId = req.userId;
    const user = await User.findById(userId).select("name username");
    if (!user) return next(new ErrorResponse("Not found", 404));
    res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
};

