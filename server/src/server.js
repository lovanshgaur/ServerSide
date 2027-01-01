const express = require("express");
const app = express();

require("dotenv").config();
const PORT = process.env.PORT;

app.use(express.json());

const connectDB = require("./config/DB.js");
connectDB();

const userRoutes = require("./routes/userRoutes.js");
const authRoutes = require("./routes/authRoutes.js");
app.use("/", userRoutes);
app.use("/auth", authRoutes);

app.listen(PORT, () => {
  console.log("Server of TheCrew running wild on :", PORT);
});
