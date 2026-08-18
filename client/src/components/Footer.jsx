// client/src/components/Footer.jsx

import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-10">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center">
        
        {/* Left section */}
        <div className="mb-4 md:mb-0">
          <h2 className="text-lg font-bold">AuctionApp</h2>
          <p className="text-sm text-gray-400">Connecting buyers and sellers worldwide.</p>
        </div>

        {/* Center section */}
        <div className="flex space-x-6 mb-4 md:mb-0">
          <Link to="/" className="hover:text-blue-400">Home</Link>
          <Link to="/my-bids" className="hover:text-blue-400">My Bids</Link>
          <Link to="/seller-dashboard" className="hover:text-blue-400">Seller Dashboard</Link>
          <Link to="/profile" className="hover:text-blue-400">Profile</Link>
        </div>

        {/* Right section */}
        <div className="text-sm text-gray-400 text-center md:text-right">
          <p>&copy; {new Date().getFullYear()} AuctionApp</p>
          <p>All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
