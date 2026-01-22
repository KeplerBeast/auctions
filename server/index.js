const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
require('dotenv').config();
require('./db'); // MongoDB connection

// Initialize express app
const app = express();
const PORT = process.env.PORT || 8080;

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

// Middleware
app.use(cors());
app.use(express.json()); 

// Static folder for serving uploaded images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Importing Routes
const userRoutes = require('./routes/userRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const auctionsRoute = require('./routes/auctionRoutes');

// Use Routes
app.use('/users', userRoutes);
app.use('/categories', categoryRoutes);
app.use('/auctions', auctionsRoute);

// Root route
app.get('/', (req, res) => {
  res.send('Server is running');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
