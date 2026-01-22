import React from "react";
import { useNavigate } from "react-router-dom";


const Header = ({ user, onLoginClick }) => {
  const navigate = useNavigate();

  const handleLoginClick = () => {
    // Navigate to login page
    navigate("/");
    if (onLoginClick) onLoginClick();
  };

  return (
    <header className="w-full bg-white shadow-md p-4 flex justify-between items-center">
      <h1 className="text-xl font-semibold text-gray-700 italic">Bid Smart, Win Big!</h1>

      {user ? (
        <div className="flex items-center">
          <span className="mr-4">Hello, {user.name}</span>
          <button
            onClick={handleLoginClick}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Logout
          </button>
        </div>
      ) : (
        <button
          onClick={handleLoginClick}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
         Logout
        </button>
      )}
    </header>
  );
};

export default Header;
