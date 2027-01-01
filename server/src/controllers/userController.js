const User = require("../model/User.js");
const bcrypt = require("bcryptjs");

const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(201).json({ message: "Get Request Successful!", users });
  } catch (error) {
    res.status(500).json({ message: "Get User Error:", error: error.message });
  }
};

const postUser = async (req, res) => {
  try {
    const { username, password, email } = req.body;
    const exists = User.findOne({ $or: [{ email }, { username }] });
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
      user
    });
  } catch (error) {
    res.status(400).json({ Error: error.message });
  }
};

module.exports = { getUsers, postUser };
