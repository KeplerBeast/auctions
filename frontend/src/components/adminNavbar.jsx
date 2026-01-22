import React from 'react';
import { Link } from 'react-router-dom';  // Import Link from react-router-dom

const AdminNavbar = () => {
  return (
    <nav className="flex py-5 justify-between items-center max-w-7xl mx-auto navbar border-1">
      <div>
        <img className="w-50" src="/logo.jpg" alt="logo" />
      </div>
      <div className="flex gap-8">
        <Link to="/user">User</Link>  {/* Use Link for navigation */}
        <Link to="/auction">Auction</Link> 
        <Link to="/category">Categories</Link>

      </div>
      <div>
        <input type="text" placeholder="Search" className="border-2 p-1 rounded-xl" />
      </div>
    </nav>
  );
};

export default AdminNavbar;
