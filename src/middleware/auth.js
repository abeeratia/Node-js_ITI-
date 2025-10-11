import jwt from "jsonwebtoken";
import { promisify } from "util";
import { User } from "../models/user.js";
import { CustomError } from "../utils/customError.js";

export const auth = async (req, res, next) => {
  try {
    let token;
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) throw new CustomError("You are not logged in", 401);

    const decoded = await promisify(jwt.verify)(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);
    if (!user) throw new CustomError("User no longer exists", 401);
    req.user = user;
    next();
  } catch (err) {
    next(err);
  }
};
