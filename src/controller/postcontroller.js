import { Post } from "../models/posts.js";
import {CustomError} from "../utils/customError.js";
//&=============create post====================>
const createPost = async (req, res) => {
  try {
    const { title, content, userId } = req.body;

    if (!title || !content || !userId) {
      throw new CustomError(
        "All fields (title, content, userId) are required",
        400
      );
    }

    const post = await Post.create({ title, content, userId });

    if (!post) {
      throw new CustomError("Invalid post data", 400);
    }

    res.status(201).json({
      message: "Post created successfully",
      post,
    });
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json({ message: error.message || "Internal Server Error" });
  }
};

//&=============get all posts====================>
const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find().populate("userId", "-password");

    if (!posts || posts.length === 0) {
      throw new CustomError("No posts found", 404);
    }

    res.status(200).json({
      message: "Posts fetched successfully",
      posts,
    });
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json({ message: error.message || "Internal Server Error" });
  }
};

//&=============get post by id====================>
const getPostById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      throw new CustomError("Post ID is required", 400);
    }

    const post = await Post.findById(id).populate("userId", "-password");

    if (!post) {
      throw new CustomError("Post not found", 404);
    }

    res.status(200).json({
      message: "Post fetched successfully",
      post,
    });
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json({ message: error.message || "Internal Server Error" });
  }
};

//&=============update post====================>
const updatePost = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      throw new CustomError("Post ID is required", 400);
    }

    const post = await Post.findByIdAndUpdate(id, req.body, { new: true });

    if (!post) {
      throw new CustomError("Post not found", 404);
    }

    res.status(200).json({
      message: "Post updated successfully",
      post,
    });
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json({ message: error.message || "Internal Server Error" });
  }
};

//&=============delete post====================>
const deletePost = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      throw new CustomError("Post ID is required", 400);
    }

    const post = await Post.findByIdAndDelete(id);

    if (!post) {
      throw new CustomError("Post not found", 404);
    }

    res.status(200).json({
      message: "Post deleted successfully",
      post,
    });
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json({ message: error.message || "Internal Server Error" });
  }
};

export { getAllPosts, createPost, getPostById, updatePost, deletePost };
