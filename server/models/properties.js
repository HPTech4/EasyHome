// models/Property.js
const mongoose = require('mongoose');

const PropertySchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    location: { type: String, required: true },
    amenities: { type: [String], required: true }, // Array
    images: { type: [String], required: true },    // Array of image URLs
    
}, { timestamps: true });

module.exports = mongoose.model("Property", PropertySchema);
