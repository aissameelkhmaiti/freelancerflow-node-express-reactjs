const asyncHandler = require("express-async-handler");
const Project = require("../models/projects");

// 📌 Créer un projet (par un client)
exports.createProject = asyncHandler(async (req, res) => {
  const { title, description, budget, deadline, requiredSkills } = req.body;

  if (!title) return res.status(400).json({ message: "Le titre est requis" });


  const project = await Project.create({
    clientId: req.user.id,
    title,
    description,
    budget,
    deadline,
    requiredSkills: requiredSkills?.split(",") || [],
  });
  console.log(project)

  res.status(201).json({ message: "Projet créé avec succès", project });
});

// 📌 Obtenir tous les projets
exports.getAllProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find().populate("clientId", "fullName email");
  res.status(200).json(projects);
});

// 📌 Obtenir un projet par ID
exports.getProjectById = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id).populate("clientId", "fullName email");
  if (!project) return res.status(404).json({ message: "Projet introuvable" });

  res.status(200).json(project);
});

// 📌 Mettre à jour un projet (par le client)
exports.updateProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: "Projet introuvable" });

  if (project.clientId.toString() !== req.user.id) {
    return res.status(403).json({ message: "Non autorisé à modifier ce projet" });
  }

  const { title, description, budget, deadline, requiredSkills, status } = req.body;

  if (title) project.title = title;
  if (description) project.description = description;
  if (budget) project.budget = budget;
  if (deadline) project.deadline = deadline;
  if (requiredSkills) project.requiredSkills = requiredSkills.split(",");
  if (status && ["open", "in_progress", "completed", "closed"].includes(status)) {
    project.status = status;
  }

  const updated = await project.save();
  res.status(200).json({ message: "Projet mis à jour", project: updated });
});

// 📌 Supprimer un projet
exports.deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: "Projet introuvable" });

  if (project.clientId.toString() !== req.user.id) {
    return res.status(403).json({ message: "Non autorisé à supprimer ce projet" });
  }

  await project.deleteOne();
  res.status(200).json({ message: "Projet supprimé avec succès" });
});
