const express = require('express');
const router = express.Router();
const Property = require('../models/properties');

// ADD PROPERTY
router.post('/add', async (req, res) => {
  try {
    const { title, description, price, location, amenities, images, landlordId } = req.body;

    const property = new Property({
      title,
      description,
      price,
      location,
      amenities: typeof amenities === 'string'
        ? amenities.split(',').map(a => a.trim())
        : amenities,
      images,
      landlordId
    });

    const saved = await property.save();
    res.status(201).json(saved);

  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET ALL PROPERTIES
router.get('/all', async (req, res) => {
  try {
    const properties = await Property.find().sort({ createdAt: -1 });
    res.json(properties);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET PROPERTIES BY LANDLORD
router.get('/landlord/:id', async (req, res) => {
  try {
    const properties = await Property.find({ landlordId: req.params.id });
    res.json(properties);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
