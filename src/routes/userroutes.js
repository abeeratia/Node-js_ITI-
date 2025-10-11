import {
  createUser,
  deleteUser,
  getAllUsers,
  getUserById,
  updateUser,
} from "../controller/usercontroller.js";
import { Router } from "express";
import validator from "../middleware/validator.js";
import { createUserSchema } from "../utils/Schemas/createUserSchema.js";
import { restrictTo } from "../middleware/restrictTo.js";
import { auth } from "../middleware/auth.js";

const userRouter = Router();

userRouter
  .route("/")
  .post(restrictTo("admin"), validator(createUserSchema), createUser)
  .get(auth, restrictTo("admin"), getAllUsers);

userRouter.route("/:id").put(updateUser).get(getUserById).delete(deleteUser);

export default userRouter;
