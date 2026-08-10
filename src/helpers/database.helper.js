import db from "../models/index.js";

const connectDatabase = async () => {
  try {
    const mongoose = db.mongoose;
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error("MONGODB_URI not set in environment");
    }

    await mongoose.connect(uri, {
      dbName: process.env.MONGODB_DB || undefined,
    });

    console.log("✅ MongoDB Connected Successfully");
  } catch (error) {
    console.error("❌ Database Connection Failed");
    console.error(error);
    process.exit(1);
  }
};

export default connectDatabase;