import React from "react";
import { Link } from "react-router-dom";
import AuctionCard from "../components/auctionCard";

const AuctionList = ({ title, auctions }) => {
  if (!auctions) return null;

  return (
    <div className="space-y-4">
      <div className="text-black flex justify-between items-center max-w-7xl mx-auto">
        <h3 className="text-3xl font-semibold">{title}</h3>
        <Link to="/auction" className="border-1 cursor-pointer hover:bg-green-400 hover:text-white px-6 py-2 rounded-2xl">
          View All
        </Link>
      </div>

      {auctions.length === 0 ? (
        <p>No auctions available at the moment.</p>
      ) : (
        <div className="flex flex-wrap gap-6 justify-between max-w-7xl mx-auto p-4">
          {auctions.map((item) => (
            <AuctionCard
              key={item._id}
              image={item.imageUrl || "https://via.placeholder.com/300"}
              title={item.title}
              description={item.lotDescription}
              auctionDate={item.auctionDate}
              price={item.estimatePrice}
              lotNo={item.lotReferenceNumber}
              totalBids={item.bids ? item.bids.length : 0}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default AuctionList;
