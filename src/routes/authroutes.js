import express from "express";
import { login, signup } from "../controller/authcontroller.js";

const userAuth = express.Router();

userAuth.post("/signup", signup);
userAuth.post("/login", login);
export default userAuth;
