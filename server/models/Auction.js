const mongoose = require('mongoose');

// Category model import
const Category = require('../models/category'); // Correct path to the Category model

const auctionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  location: String,
  auctionDate: Date,
  lotReferenceNumber: String,
  auctionPeriod: String,
  lotNumber: Number,
  productionDate: String,
  pieceTitle: String,
  estimatePrice: String,
  dimensions: String,
  framed: String,
  artist: String,
  lotDescription: String,
  imageUrl: String,
  // Change from ObjectId reference to catID field
  category: {
    type: Number, // Changed to Number to match catID in Category model
    required: true,
  }
});

// Create or reuse the Auction model
const Auction = mongoose.model('Auction', auctionSchema);

module.exports = Auction;
