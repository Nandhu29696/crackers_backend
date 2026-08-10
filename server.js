import dotenv from "dotenv";
dotenv.config();

import app from "./index.js";
import connectDatabase from "./src/helpers/database.helper.js";
import seedAdmin from "./src/seeders/admin.seeder.js";
import seedData from "./src/seeders/data.seeder.js";

const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await connectDatabase();

    console.log("✅ Database Connected");
    await seedAdmin();
    await seedData();
    app.listen(PORT, () => {
      console.log("================================");
      console.log(`🚀 ERP API Running on Port ${PORT}`);
      console.log(`🌍 Environment : ${process.env.NODE_ENV}`);
      console.log("================================");
    });
  } catch (error) {
    console.error("❌ Failed to start application");
    console.error(error);
  }
})();