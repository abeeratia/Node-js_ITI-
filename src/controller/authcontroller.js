import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { promisify } from "util";
import { User } from "../models/user.js";
import { CustomError } from "../utils/customError.js";

const signToken = async (id, role) => {
  const signAsync = promisify(jwt.sign);
  return await signAsync({ id, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};

export const signup = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password)
      throw new CustomError("Name, email and password are required", 400);

    const existingUser = await User.findOne({ email });
    if (existingUser)
      throw new CustomError("Email already in use, try logging in", 400);

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || "user",
    });

    const token = await signToken(user._id, user.role);

    res.status(201).json({
      status: "success",
      token,
      data: { user },
    });
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      throw new CustomError("Email and password are required", 400);

    const user = await User.findOne({ email });
    if (!user) throw new CustomError("Incorrect email or password", 401);

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new CustomError("Incorrect email or password", 401);

    const token = await signToken(user._id, user.role);

    res.status(200).json({
      status: "success",
      token,
    });
  } catch (err) {
    next(err);
  }
};

