// client/src/pages/Home.jsx
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAuctions } from '../redux/auctionSlice';
import AuctionCard from '../components/AuctionCard';

const Home = () => {
  const dispatch = useDispatch();
  const { auctions, loading, error } = useSelector((state) => state.auctions);

  useEffect(() => {
    dispatch(fetchAuctions());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-lg font-semibold">Loading auctions...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto bg-red-100 text-red-700 p-4 rounded mt-10 text-center">
        <h2 className="font-bold mb-2">Error</h2>
        <p>{error}</p>
      </div>
    );
  }

  const safeAuctions = Array.isArray(auctions) ? auctions : auctions?.auctions || [];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Welcome banner */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-blue-700">Welcome to Auction-Escrow-Market place</h1>
        <p className="mt-2 text-gray-600 text-lg">
          Connecting buyers and sellers worldwide.
        </p>
      </div>

      {/* Auctions section */}
      <h2 className="text-3xl font-bold mb-8 text-center">Live Auctions</h2>

      {safeAuctions.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {safeAuctions.map((auction) => (
            <AuctionCard key={auction._id} auction={auction} />
          ))}
        </div>
      ) : (
        <p className="text-gray-600 text-center">
          No auctions available right now. Check back later!
        </p>
      )}
    </div>
  );
};

export default Home;

