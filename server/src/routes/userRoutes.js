const express = require("express");
const { postUser, getUsers } = require("../controllers/userController.js");
const router = express.Router();

router.get("/", getUsers);
router.post("/", postUser);

module.exports = router;
