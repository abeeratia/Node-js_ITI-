import express from "express";
import database from "./src/db/database.js";
import morgan from "morgan";
import cors from "cors";
import userRouter from "./src/routes/userroutes.js";
import postsRouter from "./src/routes/postusers.js";
import dotenv from "dotenv";
import { errorHandler } from "./src/middleware/errorHandler.js";
import { limiter } from "./src/middleware/rateLimiter.js";
dotenv.config();

const app = express();

//&=============middleware====================>
app.use(express.json());
app.use(morgan("dev"));
app.use(cors());
app.use(limiter);
app.use(errorHandler);


//&=============routes====================>

app.use("/users", userRouter);

app.use("/posts", postsRouter);


//&=============limit====================>


//&=============database====================>
database();

//&=============server====================>
app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});

export default app;