const express = require("express");
const router = express.Router();
const {
  createApplication,
  getApplicationsByProject,
  getMyApplications,
} = require("../controllers/applicationController");

const { protect, protectFreelancer, protectClient } = require("../middlewares/authMiddleware");

// Freelancer postule à un projet
router.post("/", protect, protectFreelancer, createApplication);

// Client consulte les candidatures à son projet
router.get("/project/:projectId", protect, protectClient, getApplicationsByProject);

// Freelancer consulte ses propres candidatures
router.get("/freelancer", protect, protectFreelancer, getMyApplications);

module.exports = router;
