import mongoose from "mongoose";

mongoose.set("bufferCommands", false);

const connectDb = async () => {
  const uri = process.env.MONGODB_URL || process.env.MONGODB_URI;
  if (!uri) {
    console.warn("[AI Studio] MONGODB_URL not set — using in-memory store");
    return;
  }
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    console.log("db connected");
  } catch (error) {
    console.warn("MongoDB not connected — using in-memory store:", error.message);
  }
};

export const isDbConnected = () => mongoose.connection.readyState === 1;

export default connectDb;
