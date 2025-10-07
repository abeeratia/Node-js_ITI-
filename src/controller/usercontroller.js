import { isValidObjectId } from "mongoose";
import { User } from "../models/user.js";

//&=============create user====================>
const createUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const user = await User.create({ name, email, password });
    console.log("😍user", user);

    const savedUser = user.toObject();
    delete savedUser.password;
    console.log("✅savedUser", savedUser);
    if (!user) {
      return res.status(400).json({ message: "Invalid user data" });
    }

    res.status(201).json({ message: "User created successfully", user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//&=============get all users====================>
const getAllUsers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const query = { isActive: true };
    const users = await User.find(query, "-password")
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });
    const totalUsers = await User.countDocuments(query);
    const [user, total] = await Promise.all([users, totalUsers]);
    res.status(200).json({
      message: "Users fetched successfully",
      data: user,
      total: total,
      page: Number(page),
      limit: Number(limit),
      totalPage: Math.ceil(totalUsers / limit),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//&=============get by id users====================>

const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    console.log("😒😒id", id);

    if (!isValidObjectId(id)) {
      return res
        .status(400)
        .json({ status: "error", message: "Invalid user id" });
    }

    const user = await User.findById(id, "-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({
      status: "success",
      message: "User fetched successfully",
      data: user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//&=============Put users====================>

  const updateUser = async (req, res) => {
    try {
      const { id } = req.params;
      console.log("😒😒id", id);
      
      if (!isValidObjectId(id)) {
        return res.status(400).json({ message: "Invalid user id" });
      }
      const user = await User.findByIdAndUpdate(id, req.body);
      console.log("😍user", user);
      
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.status(200).json({ message: "User updated successfully", user });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };


//&=============delete user====================>

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid user id" });
    }
    const user = await User.findByIdAndDelete(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User deleted successfully"  , user});
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { getAllUsers, createUser, getUserById, deleteUser, updateUser };
