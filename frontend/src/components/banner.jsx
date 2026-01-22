
import React from "react";

const Banner = () => {
  return (
    <div className="flex justify-between items-center max-w-7xl mx-auto lg:flex-row md:flex-row flex-col">
      <div className="space-y-4">
        <h3 className="text-2xl font-semibold text-color">Welcome to Bid</h3>
        <h1 className="text-5xl font-extrabold max-w-xs   leading-snug tracking-wider">
          Find Your Next Deal!
        </h1>
        <span className="text-lg">
          Online Auction is where everyone goes to shop, sell,and give, while
          discovering variety and affordability.
        </span>
      </div>
     
    </div>
  );
};

export default Banner;
