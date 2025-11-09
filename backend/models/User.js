const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true }, 
  email:    { type: String, required: true, unique: true },
  password: { type: String, required: true },
  
  role:     { type: String, enum: ["freelancer", "client", "admin"], required: true },

  image:    {  type: Object,
    default: {
      url: "",
      publicId: null,
    },
   }, 
  bio:       { type: String },
  location:  { type: String },

  // Freelancer uniquement
  skills:     [String],     // Exemple : ["React", "Node.js"]
  hourlyRate: Number,
  portfolio:  [String],     // Lien vers des projets

  // Client uniquement
  companyName: String,

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("User", userSchema);
