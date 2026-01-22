import React, { useState, useEffect } from "react";
import Navbar from "../components/navbar";
import Banner from "../components/banner";
import Header from "../components/header";
import LoginPage from "../pages/loginPage";
import CategoryCard from "../components/categoryCard";
import AuctionList from "../components/auctionList";  // Assuming you have a component to display auction items
import axios from "axios";

const Layout = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [categories, setCategories] = useState([]);
  const [auctions, setAuctions] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    // Fetch categories from backend
    axios
      .get("http://localhost:8080/categories")
      .then((res) => {
        console.log("Categories fetched:", res.data);
        setCategories(res.data);
      })
      .catch((err) => console.error("Failed to fetch categories:", err));

    // Fetch auction items from backend
    axios
      .get("http://localhost:8080/auctions")
      .then((res) => {
        console.log("Auctions fetched:", res.data);

        // Get today's date
        const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD format

        // Filter auctions to only include today's auctions
        const todaysAuctions = res.data.filter((item) => {
          const auctionDate = new Date(item.auctionDate).toISOString().split('T')[0];
          return auctionDate === today;
        });

        setAuctions(todaysAuctions);
      })
      .catch((err) => console.error("Failed to fetch auctions:", err));
  }, []);

  // Filter auctions based on selected category
  const filteredAuctions = selectedCategory
    ? auctions.filter((item) => {
        const categoryName = item.categoryName?.trim().toLowerCase();
        const selectedCategoryTrimmed = selectedCategory.trim().toLowerCase();
        return categoryName === selectedCategoryTrimmed;
      })
    : auctions;

  return (
    <>
      {/* Login Modal */}
    

      {/* Main layout */}
      <div className="space-y-6 relative z-0">
        <div className="layout">
          <Header onLoginClick={() => setShowLogin(true)} />
          <Navbar />
          <Banner />
        </div>

        {/* Category Section */}
        <CategoryCard categories={categories} onCategoryClick={setSelectedCategory} />

        {/* Filtered AuctionList */}
        {filteredAuctions.length > 0 ? (
          <div className="max-w-7xl mx-auto px-4">
            <AuctionList title={selectedCategory || "Today's Auctions"} auctions={filteredAuctions} />
          </div>
        ) : (
          <div className="text-center">
            <p>No auctions found for today in this category.</p>
          </div>
        )}
      </div>
    </>
  );
};

export default Layout;
