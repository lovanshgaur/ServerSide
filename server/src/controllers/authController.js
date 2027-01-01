const User = require("../model/User.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  try {
    const { username, password, email } = req.body;
    if (!{ username, password, email }) {
      return res.status(401).json({ message: "Missing Fields" });
    }
    const exists = await User.findOne({ $or: [{ email }, { username }] });
    if (exists) {
      return res
        .status(409)
        .json({ message: "Username or Email already exists!!" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      username,
      email,
      password: hashedPassword
    });
    res.status(201).json({
      message: "New User Created Successfully",
      email: user.email,
      username: user.username,
      userId: user._id
    });
  } catch (error) {
    res.status(400).json({ Error: error.message });
  }
};
const login = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!{ username, password }) {
      return res.status(401).json({ message: "Missing Fields" });
    }
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ message: "Invalid User" });
    }
    const isPassword = await bcrypt.compare(password, user.password);
    if (!isPassword) {
      return res.status(401).json({ message: "Incorrect Password!" });
    }
    const token = jwt.sign(
      { userId: user._id, username: user.username },
      process.env.CrewKey,
      { expiresIn: "7d" }
    );
    res.status(200).json({
      message: `Login Successful`,
      token
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { register, login };
