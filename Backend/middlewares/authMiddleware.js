import jwt from "jsonwebtoken";
import { ErrorResponse } from "../utils/errorHandler.js";

export const protect = (req, _res, next) => {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;
    if (!token) return next(new ErrorResponse("Not authorized", 401));
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.sub || decoded.id;
    next();
  } catch (_e) {
    next(new ErrorResponse("Token invalid", 401));
  }
};



