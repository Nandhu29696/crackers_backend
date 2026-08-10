import bcrypt from "bcryptjs";
import db from "../models/index.js";

const { User } = db;

const seedAdmin = async () => {
  try {
    const existingAdmin = await User.findOne({ email: process.env.ADMIN_EMAIL }).exec();

    if (existingAdmin) {
      console.log("✅ Admin already exists");
      return;
    }

    const hashedPassword = await bcrypt.hash(
      process.env.ADMIN_PASSWORD,
      10
    );

    await User.create({
      name: process.env.ADMIN_NAME,
      email: process.env.ADMIN_EMAIL,
      password: hashedPassword,
      role: "ADMIN",
      status: true,
    });

    console.log("✅ Default Admin Created Successfully");
    console.log("--------------------------------");
    console.log("Email :", process.env.ADMIN_EMAIL);
    console.log("Password :", process.env.ADMIN_PASSWORD);
    console.log("--------------------------------");
  } catch (error) {
    console.error("❌ Admin Seeder Error");
    console.error(error);
  }
};

export default seedAdmin;