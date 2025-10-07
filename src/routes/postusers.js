import {createPost, deletePost, getAllPosts, getPostById, updatePost} from "../controller/postcontroller.js";
import { Router } from "express";
const postsRouter = Router();


postsRouter.get("/", getAllPosts);
postsRouter.post("/", createPost);
postsRouter.get("/:id", getPostById);
postsRouter.put("/:id", updatePost);
postsRouter.delete("/:id", deletePost);










export default postsRouter;
