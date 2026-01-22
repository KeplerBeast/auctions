import React, { useState, useEffect } from "react";
import AuctionCard from "../components/auctionCard"; // Import the AuctionCard component
import Navbar from "../components/navbar";

const AuctionList = ({ title, category }) => {
  // State to store auctions
  const [auctions, setAuctions] = useState([]);
  // State to handle loading and error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const userRole = localStorage.getItem("userRole"); // Get the user role from localStorage

  // Fetch auction data using useEffect
  useEffect(() => {
    const fetchAuctions = async () => {
      try {
        const url = category
          ? `http://localhost:8080/auctions?category=${category}` // Fetch auctions by category
          : "http://localhost:8080/auctions"; // Fetch all auctions
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error("Failed to fetch auctions");
        }
        const data = await response.json();
        // Sort auctions by auctionDate, latest first
        const sortedAuctions = data.sort((a, b) => new Date(b.auctionDate) - new Date(a.auctionDate));
        setAuctions(sortedAuctions); // Set the fetched auctions to state
        setLoading(false);  // Set loading to false after data is fetched
      } catch (error) {
        setError(error.message); // Set the error message in case of failure
        setLoading(false); // Set loading to false on error
      }
    };

    fetchAuctions();
  }, [category]); // Run when category changes

  const handleDelete = async (auctionId) => {
    if (!window.confirm("Are you sure you want to delete this auction?")) return;

    try {
      const response = await fetch(`http://localhost:8080/auctions/${auctionId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setAuctions((prevAuctions) =>
          prevAuctions.filter((auction) => auction._id !== auctionId) // Remove the deleted auction from the state
        );
      } else {
        throw new Error("Failed to delete auction");
      }
    } catch (error) {
      setError("Failed to delete auction. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="text-center">
        <p>Loading auctions...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-600">
        <p>Error: {error}</p>
      </div>
    );
  }

  if (!auctions || auctions.length === 0) {
    return (
      <div className="space-y-4">
        <p>No auctions available at the moment.</p>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <h1 className="text-3xl font-semibold">{title || "All Auctions"}</h1>
      <div className="flex flex-wrap gap-6 justify-between max-w-7xl mx-auto p-4">
        {auctions.map((item) => (
          <div key={item._id} className="relative">
            <AuctionCard
              image={item.imageUrl || "https://via.placeholder.com/300"} // Use fallback image if no imageUrl
              title={item.title}
              description={item.lotDescription}
              auctionDate={item.auctionDate}
              price={item.estimatePrice}
              lotNo={item.lotReferenceNumber}
              totalBids={item.bids ? item.bids.length : 0} // Ensure bids exist before accessing length
            />
            {userRole === "admin" && (
              <button
                onClick={() => handleDelete(item._id)}
                className="absolute top-2 right-2 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
              >
                Delete
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AuctionList;
