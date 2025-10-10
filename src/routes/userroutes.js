import {
  createUser,
  deleteUser,
  getAllUsers,
  getUserById,
  updateUser,
} from "../controller/usercontroller.js";
import { Router } from "express";
import validator from "../middleware/validator.js";
// import { createUserSchema } from "../utils/Schemas/index.js";
import { createUserSchema } from "../utils/Schemas/createUserSchema.js";

const userRouter = Router();

userRouter.post("/", validator(createUserSchema), createUser);
userRouter.put("/:id", updateUser);
userRouter.get("/", getAllUsers);
userRouter.get("/:id", getUserById);
userRouter.delete("/:id", deleteUser);

export default userRouter;
