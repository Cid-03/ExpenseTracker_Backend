const express = require("express");
const {
  registerUser,
  loginController,
} = require("../controller/userController");
const authMiddleware = require("../middlewares/authMiddleware");
const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginController);

module.exports = router;
