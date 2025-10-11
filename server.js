import express from "express";
import database from "./src/db/database.js";
import morgan from "morgan";
import cors from "cors";
import userRouter from "./src/routes/userroutes.js";
import postsRouter from "./src/routes/postusers.js";
import dotenv from "dotenv";
import { errorHandler } from "./src/middleware/errorHandler.js";
import { limiter } from "./src/middleware/rateLimiter.js";
import userAuth from "./src/routes/authroutes.js";
import helmet from "helmet";
import mongoSanitize from "express-mongo-sanitize";
import { xss } from "express-xss-sanitizer";
import hpp from "hpp";

dotenv.config();

const app = express();
//&=============security====================>
app.use(helmet());
app.use(mongoSanitize());  
app.use(xss());             
app.use(hpp());             

//&=============middleware====================>
app.use(express.json());
app.use(morgan("dev"));
app.use(cors());
app.use(limiter);
app.use(errorHandler);


//&=============routes====================>

app.use("/users", userRouter);

app.use("/posts", postsRouter);

app.use("/auth", userAuth);

//&=============limit====================>


//&=============database====================>
database();

//&=============server====================>
app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});

export default app;