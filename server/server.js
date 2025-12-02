// server.js
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

// Load environment variables from .env
dotenv.config();

const app = express();

// ensure uploads directory exists for multer
const fs = require('fs');
const uploadsDir = 'uploads';
try {
  if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);
} catch (err) {
  console.error('Could not create uploads directory', err);
}

// Middleware
app.use(express.json()); // for parsing JSON
app.use(cors({ origin: process.env.CORS_ORIGIN }));
app.use('/uploads', express.static('uploads'));

// MongoDB connection
mongoose.connect(process.env.MONGO_URL)
.then(() => console.log(' MongoDB connected successfully'))
.catch((err) => console.error(' MongoDB connection error:', err));

// Import separate route files
app.use('/api/auth', require('./routes/authRegister')); // handles /api/auth/register
app.use('/api/auth', require('./routes/authLogin'));    // handles /api/auth/login

// Property and upload routes
app.use('/property', require('./routes/property'));    // handles /property/add, /property/all, /property/landlord/:id
app.use('/upload', require('./routes/upload'));        // handles /upload/images

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
});
