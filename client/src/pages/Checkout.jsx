// client/src/pages/Checkout.jsx

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';
import useAuth from '../hooks/useAuth';

const Checkout = () => {
  const { id } = useParams(); // auction ID
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [auction, setAuction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paymentStatus, setPaymentStatus] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Fetch auction details
  useEffect(() => {
    const fetchAuction = async () => {
      try {
        const { data } = await api.get(`/auctions/${id}`);
        setAuction(data);
      } catch (error) {
        setErrorMsg('Failed to load auction details.');
      } finally {
        setLoading(false);
      }
    };
    fetchAuction();
  }, [id]);

  // Handle payment
  const handlePayment = async () => {
    if (!isAuthenticated) {
      setErrorMsg('You must be logged in to complete payment.');
      return;
    }

    setPaymentStatus('Processing...');
    try {
      const { data } = await api.post(`/transactions/pay`, {
        auctionId: id,
        userId: user?._id,
      });

      if (data.success) {
        setPaymentStatus('Payment successful! Funds held in escrow.');
        // Redirect to profile or bids page after short delay
        setTimeout(() => navigate('/profile'), 3000);
      } else {
        setPaymentStatus('');
        setErrorMsg(data.message || 'Payment failed.');
      }
    } catch (error) {
      setPaymentStatus('');
      setErrorMsg(error.response?.data?.message || 'Payment error occurred.');
    }
  };

  if (loading) {
    return <p className="text-center mt-10">Loading checkout details...</p>;
  }

  if (!auction) {
    return <p className="text-center mt-10 text-red-600">{errorMsg}</p>;
  }

  return (
    <div className="max-w-lg mx-auto bg-white shadow-md rounded px-8 py-6 mt-10">
      <h2 className="text-2xl font-bold mb-6 text-center">Checkout</h2>

      <div className="mb-4">
        <p className="text-gray-700"><strong>Auction:</strong> {auction.title}</p>
      </div>
      <div className="mb-4">
        <p className="text-gray-700"><strong>Winning Bid:</strong> ${auction.currentBid}</p>
      </div>

      {errorMsg && (
        <div className="bg-red-100 text-red-700 p-2 rounded mb-4">
          {errorMsg}
        </div>
      )}

      {paymentStatus && (
        <div className="bg-green-100 text-green-700 p-2 rounded mb-4">
          {paymentStatus}
        </div>
      )}

      <button
        onClick={handlePayment}
        disabled={paymentStatus === 'Processing...'}
        className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition duration-200"
      >
        {paymentStatus === 'Processing...' ? 'Processing...' : 'Pay Now'}
      </button>
    </div>
  );
};

export default Checkout;
