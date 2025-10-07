import express from "express";
import database from "./src/db/database.js";
import morgan from "morgan";
import cors from "cors";
import userRouter from "./src/routes/userroutes.js";
import postsRouter from "./src/routes/postusers.js";
const Port = 8000;
const app = express();

//&=============middleware====================>
app.use(express.json());
app.use(morgan("dev"));
app.use(cors());



//&=============routes====================>

app.use("/users", userRouter);

app.use("/posts", postsRouter);





//&=============database====================>
database();

//&=============server====================>
app.listen(Port, () => {
  console.log(`Server is running on port ${Port}`);
});

export default app;