const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");

// GET all users
router.get("/", userController.getAllUsers);

// GET single user
router.get("/:id", userController.getUserById);

module.exports = router;
