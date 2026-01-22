const express = require('express');
const router = express.Router();
const Auction = require('../models/auction');
const Category = require('../models/category');
const multer = require('multer');
const path = require('path');

// Set up multer for file upload
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './uploads');  // Save files in the 'uploads' folder
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));  // Save file with a unique name
  },
});

const upload = multer({ storage: storage });

// Create new auction
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const {
      title, location, auctionDate, lotReferenceNumber,
      auctionPeriod, lotNumber, productionDate, pieceTitle,
      estimatePrice, dimensions, framed, artist,
      lotDescription, categoryID
    } = req.body;

    if (!title || !location || !auctionDate || !categoryID) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Handle image upload and set the URL
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

    const category = await Category.findOne({ catID: categoryID });
    if (!category) {
      return res.status(400).json({ error: 'Category does not exist' });
    }

    const auction = new Auction({
      title, location, auctionDate, lotReferenceNumber,
      auctionPeriod, lotNumber, productionDate, pieceTitle,
      estimatePrice, dimensions, framed, artist,
      lotDescription, imageUrl,  // Save the image URL to the auction
      category: category.catID,
    });

    await auction.save();
    res.status(201).json({ message: 'Auction created successfully', auction });
  } catch (err) {
    console.error('Error creating auction:', err);
    res.status(500).json({ error: 'Failed to create auction', details: err.message });
  }
});

// GET: Auctions by Category
router.get('/category/:categoryID', async (req, res) => {
  try {
    const { categoryID } = req.params;
    const auctions = await Auction.find({ category: categoryID });

    if (!auctions.length) {
      return res.status(404).json({ message: 'No auctions found for this category' });
    }

    res.status(200).json(auctions);
  } catch (err) {
    console.error('Error fetching auctions:', err);
    res.status(500).json({ error: 'Failed to fetch auctions', details: err.message });
  }
});

// GET: All Auctions
router.get('/', async (req, res) => {
  try {
    const auctions = await Auction.find();
    if (!auctions.length) {
      return res.status(404).json({ message: 'No auctions found' });
    }
    res.status(200).json(auctions);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch auctions', details: err.message });
  }
});

// GET: Single Auction by ID
router.get('/:id', async (req, res) => {
  try {
    const auction = await Auction.findById(req.params.id);
    if (!auction) {
      return res.status(404).json({ message: 'Auction not found' });
    }
    res.status(200).json(auction);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch auction', details: err.message });
  }
});

module.exports = router;
