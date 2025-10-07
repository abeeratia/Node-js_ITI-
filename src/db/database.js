import mongoose from "mongoose";

const database = () => mongoose.connect("mongodb://localhost:27017/mydb")
  .then(() => console.log("✅ DB connected"))
  .catch((err) => console.error(err, "❌ DB connection failed"));

export default database;
