const Application = require("../models/applications");
const asyncHandler = require("express-async-handler");

// POST /api/applications
exports.createApplication = asyncHandler(async (req, res) => {
  const { projectId, coverLetter, proposedBudget } = req.body;

  if (!projectId || !coverLetter || !proposedBudget) {
    return res.status(400).json({ message: "Tous les champs sont requis." });
  }

  const newApplication = await Application.create({
    projectId,
    freelancerId: req.user.id, // venant du middleware protect
    coverLetter,
    proposedBudget,
  });

  res.status(201).json({ message: "Candidature soumise avec succès", application: newApplication });
});

// GET /api/applications/project/:projectId
exports.getApplicationsByProject = asyncHandler(async (req, res) => {
  const applications = await Application.find({ projectId: req.params.projectId }).populate("freelancerId", "fullName email");
  res.json(applications);
});

// GET /api/applications/freelancer
exports.getMyApplications = asyncHandler(async (req, res) => {
  const applications = await Application.find({ freelancerId: req.user.id }).populate("projectId", "title");
  res.json(applications);
});
