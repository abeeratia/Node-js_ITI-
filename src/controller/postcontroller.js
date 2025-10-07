import { Post } from "../models/posts.js";

//&=============create post====================>
const createPost = async (req, res) => {
  try {
    const { title, content, userId } = req.body;
    const post = await Post.create({ title, content, userId });
    if (!post) {
      return res.status(400).json({ message: "Invalid post data" });
    }
    res.status(201).json({ message: "Post created successfully", post });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//&=============get all posts====================>
const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find().populate("userId");
    if (!posts) {
      return res.status(404).json({ message: "Posts not found" });
    }
    res.status(200).json({ message: "Posts fetched successfully", posts });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//&=============get all posts By id====================>

    const getPostById = async (req, res) => {
      try {
        const { id } = req.params;
        const post = await Post.findById(id).populate("userId");
        if (!post) {
          return res.status(404).json({ status:"error", message: "Post not found" });
        }
        res.status(200).json({ message: "Post fetched successfully", post });
      } catch (error) {
        res.status(500).json({status:"error", message: error.message });
      }
    };

    //&=============update Post====================>

  const updatePost = async (req, res) => {
    try {
      const { id } = req.params;
      const post = await Post.findByIdAndUpdate(id, req.body);
      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }
      res.status(200).json({ message: "Post updated successfully", post });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };
//&=============delete Post====================>
    const deletePost = async (req, res) => {
      try {
        const { id } = req.params;
        const post = await Post.findByIdAndDelete(id);
        if (!post) {
          return res.status(404).json({ message: "Post not found" });
        }
        res.status(200).json({ message: "Post deleted successfully", post });
      } catch (error) {
        res.status(500).json({ message: error.message });
      }
    }
export { getAllPosts, createPost, getPostById, updatePost, deletePost };
