// server.js
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

// Load environment variables from .env
dotenv.config();

const app = express();

// Middleware
app.use(express.json()); // for parsing JSON
app.use(cors({ origin: process.env.CORS_ORIGIN }));

// MongoDB connection
mongoose.connect(process.env.MONGO_URL)
.then(() => console.log(' MongoDB connected successfully'))
.catch((err) => console.error(' MongoDB connection error:', err));

// Import separate route files
app.use('/api/auth', require('./routes/authRegister')); // handles /register
app.use('/api/auth', require('./routes/authLogin'));    // handles /login

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
});
