const express = require("express");
const router = express.Router();
const projectController = require("../controllers/projectController");

const { protect,protectClient } = require("../middlewares/authMiddleware");

router.post("/", protect,protectClient, projectController.createProject);
router.get("/", projectController.getAllProjects);
router.get("/:id", projectController.getProjectById);
router.put("/:id", protect,protectClient, projectController.updateProject);
router.delete("/:id", protect,protectClient, projectController.deleteProject);

module.exports = router;
