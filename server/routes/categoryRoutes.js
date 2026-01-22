const express = require('express');
const router = express.Router();
const Category = require('../models/category');

// Create a new category
router.post('/create', async (req, res) => {
  const { catID, name, description } = req.body;

  try {
    // Check if the category already exists by name
    const existingCategory = await Category.findOne({ name });
    if (existingCategory) {
      return res.status(400).json({ message: 'Category already exists' });
    }

    // Ensure catID is provided
    if (!catID) {
      return res.status(400).json({ message: 'catID is required' });
    }

    // Create a new category
    const newCategory = new Category({ catID, name, description });
    await newCategory.save();

    res.status(201).json({ message: 'Category created successfully', category: newCategory });
  } catch (err) {
    res.status(500).json({ error: 'Server error', details: err.message });
  }
});

// Get all categories, sorted by catID
router.get('/', async (req, res) => {
  try {
    const categories = await Category.find().sort({ catID: 1 }); // Sort by catID in ascending order
    res.status(200).json(categories);
  } catch (err) {
    res.status(500).json({ error: 'Server error', details: err.message });
  }
});

module.exports = router;
