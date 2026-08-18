// client/src/components/AuctionCard.jsx

import React from 'react';
import { useNavigate } from 'react-router-dom';

const AuctionCard = ({ auction }) => {
  const navigate = useNavigate();

  const handleJoinAuction = () => {
    navigate(`/auction/${auction._id}`);
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-4 flex flex-col justify-between">
      {/* Auction Image */}
      <img
        src={auction.image || '/placeholder.png'}
        alt={auction.title}
        className="w-full h-48 object-cover rounded-md mb-4"
      />

      {/* Auction Title */}
      <h3 className="text-xl font-semibold mb-2">{auction.title}</h3>

      {/* Auction Description */}
      <p className="text-gray-600 mb-3 line-clamp-3">{auction.description}</p>

      {/* Auction Info */}
      <div className="flex justify-between items-center mb-3">
        <span className="text-gray-800 font-bold">
          Current Bid: ${auction.currentBid}
        </span>
        <span className="text-sm text-gray-500">
          Ends: {new Date(auction.endTime).toLocaleString()}
        </span>
      </div>

      {/* Join Auction Button */}
      <button
        onClick={handleJoinAuction}
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition duration-200"
      >
        Join Auction
      </button>
    </div>
  );
};

export default AuctionCard;
