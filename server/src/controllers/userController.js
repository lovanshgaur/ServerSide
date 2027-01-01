const User = require("../model/User.js");

const getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password -email");
    res.status(200).json({ message: "Get Request Successful!", users });
  } catch (error) {
    res.status(500).json({ message: "Get User Error:", error: error.message });
  }
};

module.exports = { getUsers };
