const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  catID: {
    type: Number,
    required: true,         // User must provide this
    unique: true            // Ensure uniqueness
  },
  name: {
    type: String,
    required: true,
    unique: true, // Ensures category names are unique
  },
  description: {
    type: String,
    required: true,
  },
});

// Check if the model already exists in mongoose.models before defining it
const Category = mongoose.models.Category || mongoose.model('Category', categorySchema);

module.exports = Category;
