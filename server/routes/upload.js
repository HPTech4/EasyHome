const express = require('express');
const multer = require('multer');
const path = require('path');

const router = express.Router();

// Where to store images
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) =>
    cb(null, Date.now() + '-' + file.originalname)
});

const upload = multer({ storage });

// Upload route
router.post('/images', upload.array('images', 10), (req, res) => {
  const urls = req.files.map(file => `/uploads/${file.filename}`);
  res.json({ urls });
});

module.exports = router;
