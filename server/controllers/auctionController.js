const Auction = require('../models/auction');

// Get Auctions by Category
exports.getAuctionsByCategory = async (req, res) => {
  try {
    const catID = req.params.catID; // Get catID from URL parameter
    if (!catID) {
      return res.status(400).json({ message: "Category ID (catID) is required" });
    }

    // Fetch auctions by catID
    const auctions = await Auction.find({ category: catID });
    
    if (!auctions || auctions.length === 0) {
      return res.status(404).json({ message: "No auctions found for this category" });
    }

    res.status(200).json(auctions);
  } catch (error) {
    console.error('Error fetching auctions:', error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
