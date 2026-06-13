const express = require("express");
const router = express.Router();

const { login, register } = require("../controllers/authController");

// AUTH ROUTES
router.post("/register", register);
router.post("/login", login);

module.exports = router;