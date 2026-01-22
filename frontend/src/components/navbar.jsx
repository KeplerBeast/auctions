import React from "react";
import { Link } from "react-router-dom"; // Import Link to handle routing

const Navbar = () => {
  return (
    <nav className="flex py-5 justify-between items-center max-w-7xl mx-auto navbar border-1">
      <div>
        <img className="w-50" src="/logo.jpg" alt="logo" />
      </div>
      <div className="flex gap-8">
        <Link to="/user">Home</Link>  {/* Link to Home page */}
        <Link to="/category">Category</Link>  {/* Link to Category page */}
        <Link to="/auction">Auction</Link>  {/* Link to Auction page */}
      </div>
      <div>
       
      </div>
    </nav>
  );
};

export default Navbar;
