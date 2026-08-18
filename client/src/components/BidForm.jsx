// client/src/components/BidForm.jsx

import React, { useState } from 'react';
import useAuth from '../hooks/useAuth';

const BidForm = ({ auctionId, socket }) => {
  const { user, isAuthenticated } = useAuth();
  const [amount, setAmount] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleBidSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!isAuthenticated) {
      setErrorMsg('You must be logged in to place a bid.');
      return;
    }

    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      setErrorMsg('Please enter a valid bid amount.');
      return;
    }

    setLoading(true);

    // Emit bid event to server
    socket.emit('place-bid', {
      auctionId,
      userId: user?._id,
      name: user?.name,
      amount: Number(amount),
    });

    setAmount('');
    setLoading(false);
  };

  return (
    <div className="mt-6">
      <form onSubmit={handleBidSubmit} className="flex items-center space-x-2">
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter your bid"
          className="flex-grow px-3 py-2 border rounded focus:outline-none focus:ring focus:border-blue-300"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition duration-200"
        >
          {loading ? 'Placing...' : 'Place Bid'}
        </button>
      </form>

      {errorMsg && (
        <p className="text-red-600 mt-2 text-sm">{errorMsg}</p>
      )}
    </div>
  );
};

export default BidForm;
