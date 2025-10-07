import { createUser, deleteUser, getAllUsers, getUserById, updateUser } from "../controller/usercontroller.js";
import { Router } from "express";
const userRouter = Router();

userRouter.post("/", createUser);
userRouter.put("/:id", updateUser);
userRouter.get("/", getAllUsers);
userRouter.get("/:id", getUserById);
userRouter.delete("/:id", deleteUser);
export default userRouter;
