// models/User.js
const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },                 // matches frontend 'name'
  email: { type: String, required: true, unique: true }, // unique email
  role: { 
    type: String, 
    required: true, 
    enum: ['landlord', 'agent', 'tenant']               // allowed roles strickly
  },
  phonenumber: { type: String, required: true },         // matches frontend
  password: { type: String, required: true }            // will be hashed in backend
}, { timestamps: true });                                // adds createdAt and updatedAt

module.exports = mongoose.model('User', UserSchema);
