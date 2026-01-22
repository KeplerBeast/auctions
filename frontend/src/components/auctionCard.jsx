import React from "react";

const AuctionCard = ({
  image,
  title,
  description,
  auctionDate,
  price,
  lotNo,
  totalBids,
}) => {
  const imageUrl = image ? `http://localhost:8080${image}` : "https://via.placeholder.com/300";  // Fallback image URL

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 p-5 w-full sm:w-72 flex flex-col justify-between h-[450px]">
      <img
        src={imageUrl}
        alt={title}
        className="w-full h-40 object-cover rounded-lg"
      />
      <div className="flex flex-col gap-1 flex-grow">
        <h2 className="text-lg font-semibold text-gray-800 mt-2">{title}</h2>
        <p className="text-sm text-gray-600 line-clamp-2">{description || "No description available"}</p>
        <p className="text-sm text-gray-700">
          <span className="font-medium">Auction Date:</span> {auctionDate ? new Date(auctionDate).toLocaleDateString() : "N/A"}
        </p>
        <p className="text-sm text-gray-700">
          <span className="font-medium">Price:</span> {price ? `$${price}` : "N/A"}
        </p>
        <p className="text-sm text-gray-700">
          <span className="font-medium">Lot No:</span> {lotNo || "N/A"}
        </p>
        {totalBids !== undefined && (
          <p className="text-sm text-gray-700">
            <span className="font-medium">Total Bids:</span> {totalBids || 0}
          </p>
        )}
      </div>
      <div className="text-sm font-medium text-black border border-black rounded-2xl cursor-pointer hover:bg-green-400 hover:text-white flex justify-center py-2 mt-3">
        Bid Now
      </div>
    </div>
  );
};

export default AuctionCard;
