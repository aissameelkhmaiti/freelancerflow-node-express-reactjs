const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const { protect } = require("../middlewares/authMiddleware");
const photoUpload = require("../middlewares/photoUpload");

router.post("/register", photoUpload.single("image"), authController.registerUser);
router.post("/login", authController.login);
router.get("/me", protect, authController.getMe);

module.exports = router;
