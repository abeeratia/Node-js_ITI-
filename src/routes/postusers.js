import {
  createPost,
  deletePost,
  getAllPosts,
  getPostById,
  updatePost,
} from "../controller/postcontroller.js";
import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { restrictTo } from "../middleware/restrictTo.js";
const postsRouter = Router();

postsRouter.get("/", auth, restrictTo("user", "admin"), getAllPosts);
postsRouter.post("/", createPost);
postsRouter.get("/:id", getPostById);
postsRouter.put("/:id", updatePost);
postsRouter.delete("/:id", deletePost);

export default postsRouter;
