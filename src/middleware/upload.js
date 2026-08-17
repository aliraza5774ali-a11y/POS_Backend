const multer = require("multer");
const path = require("path");
const fs = require("fs");

const config = require("../config/env");

// Configurable so the uploads folder can live outside the deploy directory on
// cPanel — otherwise replacing the app folder on redeploy wipes every image.
const uploadDir = path.join(config.uploads.dir, "items");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },

  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() + "-" + Math.round(Math.random() * 1e9) +
      path.extname(file.originalname);

    cb(null, uniqueName);
  }
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed"));
  }
};

module.exports = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: config.uploads.maxFileSizeMb * 1024 * 1024
  }
});
