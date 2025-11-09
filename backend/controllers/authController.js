const fs = require("fs");
const path = require("path");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const asyncHandler = require("express-async-handler");
const User = require("../models/User");
const { cloudinaryUploadImage } = require("../utils/cloudinary");

// Inscription utilisateur (freelancer ou client)
exports.registerUser = asyncHandler(async (req, res) => {
  try {
    const {
      fullName,
      email,
      password,
      confirmPassword,
      role,
      bio,
      location,
      skills,
      hourlyRate,
      portfolio,
      companyName
    } = req.body;

    // Vérification des champs requis
    if (!email || !password || !confirmPassword || !fullName || !role) {
      return res.status(400).json({ message: "Champs obligatoires manquants." });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Les mots de passe ne correspondent pas." });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Cet utilisateur existe déjà." });
    }

    // Vérification de l'image
    if (!req.file) {
      return res.status(400).json({ message: "Aucune image fournie." });
    }

    // Upload image vers Cloudinary
    const imagePath = path.join(__dirname, `../images/${req.file.filename}`);
    const result = await cloudinaryUploadImage(imagePath);
    fs.unlinkSync(imagePath); // Supprimer image du dossier local après upload

    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // Créer l'utilisateur
    const newUser = new User({
      fullName,
      email,
      password: hashedPassword,
      role,
      image: {
        url: result.secure_url,
        publicId: result.public_id,
      },
      bio,
      location,
      skills,
      hourlyRate,
      portfolio,
      companyName,
    });

    const savedUser = await newUser.save();

    res.status(201).json({
      message: "Utilisateur inscrit avec succès.",
      user: savedUser,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ message: "Utilisateur introuvable." });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ message: "Identifiants invalides." });

  const token = jwt.sign(
    { id: user._id, role: user.role, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  res.json({
    token,
    user: {
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      avatarUrl: user.avatarUrl,
    },
  });
});

exports.getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  res.json(user);
});
