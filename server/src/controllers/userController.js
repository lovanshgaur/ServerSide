const User = require("../model/User.js");

const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json({ message: "Get Request Successful!", users });
  } catch (error) {
    res.json("Get User Error:", error.message);
  }
};

const postUser = async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json({
      message: "New User Created Successfully",
      user
    });
  } catch (error) {
    res.json({ Error: error.message });
  }
};

module.exports = { getUsers, postUser };
