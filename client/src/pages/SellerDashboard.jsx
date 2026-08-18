// client/src/pages/SellerDashboard.jsx

import React, { useEffect, useState } from 'react';
import api from '../api/axiosConfig';
import useAuth from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

const SellerDashboard = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [auctions, setAuctions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const fetchSellerAuctions = async () => {
      if (!isAuthenticated) {
        setErrorMsg('You must be logged in as a seller to view your dashboard.');
        setLoading(false);
        return;
      }

      try {
        const { data } = await api.get(`/auctions/seller/${user._id}`);
        setAuctions(data);
      } catch (error) {
        setErrorMsg('Failed to load your auctions.');
      } finally {
        setLoading(false);
      }
    };

    fetchSellerAuctions();
  }, [isAuthenticated, user]);

  const handleEndAuction = async (auctionId) => {
    try {
      await api.post(`/auctions/${auctionId}/end`);
      setAuctions((prev) =>
        prev.map((auction) =>
          auction._id === auctionId ? { ...auction, status: 'ended' } : auction
        )
      );
    } catch (error) {
      setErrorMsg('Failed to end auction.');
    }
  };

  if (loading) {
    return <p className="text-center mt-10">Loading your auctions...</p>;
  }

  if (errorMsg) {
    return (
      <div className="max-w-md mx-auto bg-red-100 text-red-700 p-4 rounded mt-10 text-center">
        {errorMsg}
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-md rounded px-8 py-6 mt-10">
      <h2 className="text-2xl font-bold mb-6 text-center">Seller Dashboard</h2>

      {auctions.length === 0 ? (
        <p className="text-gray-600 text-center">You haven’t created any auctions yet.</p>
      ) : (
        <ul className="divide-y divide-gray-200">
          {auctions.map((auction) => (
            <li key={auction._id} className="py-4 flex justify-between items-center">
              <div>
                <p className="font-semibold">{auction.title}</p>
                <p className="text-sm text-gray-500">
                  Current Bid: ${auction.currentBid} | Status: {auction.status}
                </p>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => navigate(`/auction/${auction._id}`)}
                  className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition duration-200"
                >
                  View
                </button>
                {auction.status !== 'ended' && (
                  <button
                    onClick={() => handleEndAuction(auction._id)}
                    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition duration-200"
                  >
                    End Auction
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SellerDashboard;
