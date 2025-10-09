import mongoose from "mongoose";
import _env from ".";

const connectDB = async () => {
  try {
    await mongoose.connect(_env.database_url, {});
    console.log("MongoDB Connected");
  } catch (error) {
    console.log("DB connecting error: ", error);
    process.exit(1);
  }
};

export default connectDB;
