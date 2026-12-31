const mongoose = require("mongoose");
async function connectDB() {
  try {
    await mongoose.connect(process.env.DB_URI);
    console.log("Database Connected!!");
  } catch (error) {
    console.error("Database connection failiure: ", error.message);
    process.exit(1);
  }
}
module.exports = connectDB;
