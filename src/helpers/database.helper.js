import db from "../models/index.js";

const connectDatabase = async () => {
  try {
    const mongoose = db.mongoose;
    mongoose.set("strictQuery", false);

    let rawUri = process.env.MONGODB_URI;
    if (!rawUri) {
      throw new Error("MONGODB_URI not set in environment");
    }

    // strip accidental surrounding quotes
    const uri = rawUri.replace(/^\"(.*)\"$/, "$1").replace(/^\'(.*)\'$/, "$1");

    await mongoose.connect(uri, {
      dbName: process.env.MONGODB_DB || undefined,
      serverSelectionTimeoutMS: 10000,
      connectTimeoutMS: 10000,
    });

    console.log("✅ MongoDB Connected Successfully");
  } catch (error) {
    console.error("❌ Database Connection Failed");
    console.error(error && error.message ? error.message : error);
    process.exit(1);
  }
};

export default connectDatabase;