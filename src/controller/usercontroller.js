import { isValidObjectId } from "mongoose";
import { User } from "../models/user.js";
import {CustomError} from "../utils/customError.js";
//&=============create user====================>
const createUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      throw new CustomError("All fields are required", 400);
    }

    const user = await User.create({ name, email, password });
    if (!user) {
      throw new CustomError("Invalid user data", 400);
    }

    const savedUser = user.toObject();
    delete savedUser.password;

    res.status(201).json({
      message: "User created successfully",
      user: savedUser,
    });
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json({ message: error.message || "Internal Server Error" });
  }
};

//&=============get all users====================>
const getAllUsers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const query = { isActive: true };

    const [users, totalUsers] = await Promise.all([
      User.find(query, "-password")
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 }),
      User.countDocuments(query),
    ]);

    if (!users.length) {
      throw new CustomError("No users found", 404);
    }

    res.status(200).json({
      message: "Users fetched successfully",
      data: users,
      total: totalUsers,
      results: users.length,
      page,
      limit,
      totalPage: Math.ceil(totalUsers / limit),
    });
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json({ message: error.message || "Internal Server Error" });
  }
};

//&=============get by id====================>
const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      throw new CustomError("Invalid user id", 400);
    }

    const user = await User.findById(id, "-password");
    if (!user) {
      throw new CustomError("User not found", 404);
    }

    res.status(200).json({
      status: "success",
      message: "User fetched successfully",
      data: user,
    });
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json({ message: error.message || "Internal Server Error" });
  }
};

//&=============update user====================>
const updateUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      throw new CustomError("Invalid user id", 400);
    }

    const user = await User.findByIdAndUpdate(id, req.body, { new: true });
    if (!user) {
      throw new CustomError("User not found", 404);
    }

    res.status(200).json({
      message: "User updated successfully",
      user,
    });
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json({ message: error.message || "Internal Server Error" });
  }
};

//&=============delete user====================>
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      throw new CustomError("Invalid user id", 400);
    }

    const user = await User.findByIdAndDelete(id);
    if (!user) {
      throw new CustomError("User not found", 404);
    }

    res.status(200).json({
      message: "User deleted successfully",
      user,
    });
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json({ message: error.message || "Internal Server Error" });
  }
};

export { getAllUsers, createUser, getUserById, deleteUser, updateUser };
