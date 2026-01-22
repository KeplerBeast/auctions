import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import AddAuctionForm from '../components/addAuctionForm'; // Ensure this path is correct
import AuctionList from '../components/auctionList'; // Assuming you have a component to display auction items

import Header from '../components/header';

const OrganizerLayout = () => {
  const [showForm, setShowForm] = useState(false);
  const [auctions, setAuctions] = useState([]);
  const [allAuctions, setAllAuctions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));

    // Log the user data for debugging
    console.log('User from localStorage:', user);

    // Check if the user is not logged in or if they are not an organizer
    if (!user || user.role !== 'organizer') {
      alert('You must be logged in as an organizer to access this page.');
      navigate('/'); // Redirect to login page if not an organizer
    }

    // Fetch all auctions
    axios
      .get('http://localhost:8080/auctions')
      .then((res) => {
        console.log('Auctions fetched:', res.data);
        setAllAuctions(res.data); // Set all auctions

        // Fetch today's auctions
        const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD format
        const todaysAuctions = res.data.filter((item) => {
          const auctionDate = new Date(item.auctionDate).toISOString().split('T')[0];
          return auctionDate === today;
        });

        setAuctions(todaysAuctions); // Set today's auctions
      })
      .catch((err) => console.error('Failed to fetch auctions:', err));
  }, [navigate]);

  const handleSubmit = (auctionData) => {
    const user = JSON.parse(localStorage.getItem('user'));

    if (!user) {
      alert('User not logged in.');
      return;
    }

    if (user.role !== 'organizer') {
      alert('You must be logged in as an organizer to submit.');
      return;
    }

    // Add your form submission logic here (API call, form data processing, etc.)
    console.log('Auction data to submit:', auctionData);
    alert('Auction submitted successfully!');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-4">
      <Header/>
      <div className="flex justify-between items-center">
        <nav className="flex items-center space-x-6">
          {/* Logo */}
          <img 
            src="/logo.jpg" 
            alt="Logo" 
            className="w-50 object-contain" 
            onClick={() => navigate('/organizer')} 
            style={{ cursor: 'pointer' }} 
          />

          <div className="space-x-6">
            <button
              onClick={() => navigate('/organizer')}
              className="text-gray-800 hover:text-green-500 transition"
            >
              Home
            </button>
            <button
              onClick={() => navigate('/auction')}
              className="text-gray-800 hover:text-green-500 transition"
            >
              My Auctions
            </button>
            <button
              onClick={() => {
                localStorage.removeItem('user'); // Clear the user from localStorage
                navigate('/'); // Redirect to login page after logout
              }}
              className="text-gray-800 hover:text-red-500 transition"
            >
              Logout
            </button>
          </div>
        </nav>

        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-green-500 text-white px-6 py-2 rounded-2xl hover:bg-green-600 transition"
        >
          {showForm ? 'Close Form' : 'Add Auction'}
        </button>
      </div>

      {/* Render the AddAuctionForm if showForm is true */}
      {showForm && <AddAuctionForm handleSubmit={handleSubmit} />}

      {/* List of Today's Auctions */}
      <div className="mt-6">
        <AuctionList auctions={auctions} title={'Today\'s Auctions'}/>

        {/* List of All Auctions */}

        <AuctionList auctions={allAuctions} title={'All Auctions'} />
      </div>
    </div>
  );
};

export default OrganizerLayout;
