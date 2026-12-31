const express = require("express");
const connectDB = require("./config/DB.js");
const app = express();
require("dotenv").config();

const PORT = process.env.PORT;

// Connect Database
connectDB();

app.get("/", (req, res) => {
  res.send("init thecrew");
});
app.listen(PORT, () => {
  console.log("Server of TheCrew running wild on :", PORT);
});
