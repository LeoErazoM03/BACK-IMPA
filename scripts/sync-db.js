import { sequelize } from "../src/models/index.js";

(async () => {
  try {
    console.log("Starting sequelize.sync({ alter: true }) — this will create/alter tables in your DB");
    await sequelize.sync({ alter: true });
    console.log("✅ Database synced");
    process.exit(0);
  } catch (err) {
    console.error("❌ Error syncing database:", err);
    process.exit(1);
  }
})();
