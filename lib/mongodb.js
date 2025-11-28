import mongoose from "mongoose";

export const connectMongoDB = async () => {
  try {
    if (mongoose.connection.readyState === 1) {
      console.log("✅ Already connected to MongoDB Atlas");
      return;
    }

    const uri = process.env.MONGODB_URI;
    if (!uri) throw new Error("❌ MONGODB_URI is missing");

    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 15000,
      socketTimeoutMS: 20000,
      ssl: true,
      retryWrites: true,
      w: "majority",
    });

    console.log("✅ Connected to MongoDB Atlas successfully");
  } catch (error) {
    console.error("❌ Error connecting to MongoDB:", error);
    throw error;
  }
};
