import rateLimit from "express-rate-limit";
import { CustomError } from "../utils/customError.js";

export const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  handler: (req, res, next, options) => {
    throw new CustomError("Too many requests, please try again later.", 429);
  },
});
