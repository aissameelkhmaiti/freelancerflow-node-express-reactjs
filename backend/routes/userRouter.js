const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const { protect } = require("../middlewares/authMiddleware");
const photoUpload = require("../middlewares/photoUpload");


// Users
router.get("/", protect, userController.getAllUsers);
router.get("/:id", protect, userController.getUserById);

router.delete("/:id", protect, userController.deleteUser);

module.exports = router;
