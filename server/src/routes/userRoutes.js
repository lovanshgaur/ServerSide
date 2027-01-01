const express = require("express");
const router = express.Router();
const { getUsers } = require("../controllers/userController.js");
const { auth } = require("../middlewares/authMiddleware.js");



router.get("/", auth, getUsers);

module.exports = router;
