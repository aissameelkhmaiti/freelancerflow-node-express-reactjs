// backend/uploadMiddleware.js
const path = require("path");
const multer = require("multer");

// Stockage des photos dans dossier /images
const photoStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, "../images"));
  },
  filename: function (req, file, cb) {
    const timestamp = new Date().toISOString().replace(/:/g, "-");
    cb(null, `${timestamp}-${file.originalname}`);
  },
});

// Middleware Multer
const photoUpload = multer({
  storage: photoStorage,
  fileFilter: function (req, file, cb) {
    if (file.mimetype.startsWith("image")) {
      cb(null, true);
    } else {
      cb(new Error("Unsupported file format"), false);
    }
  },
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 Mo max
});

module.exports = photoUpload;
