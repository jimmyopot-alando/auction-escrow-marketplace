// client/src/pages/MyBids.jsx

import React, { useEffect, useState } from 'react';
import api from '../api/axiosConfig';
import useAuth from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

const MyBids = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [bids, setBids] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const fetchMyBids = async () => {
      if (!isAuthenticated) {
        setErrorMsg('You must be logged in to view your bids.');
        setLoading(false);
        return;
      }

      try {
        const { data } = await api.get(`/bids/user/${user._id}`);
        setBids(data);
      } catch (error) {
        setErrorMsg('Failed to load your bids.');
      } finally {
        setLoading(false);
      }
    };

    fetchMyBids();
  }, [isAuthenticated, user]);

  if (loading) {
    return <p className="text-center mt-10">Loading your bids...</p>;
  }

  if (errorMsg) {
    return (
      <div className="max-w-md mx-auto bg-red-100 text-red-700 p-4 rounded mt-10 text-center">
        {errorMsg}
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-md rounded px-8 py-6 mt-10">
      <h2 className="text-2xl font-bold mb-6 text-center">My Bids</h2>

      {bids.length === 0 ? (
        <p className="text-gray-600 text-center">You haven’t placed any bids yet.</p>
      ) : (
        <ul className="divide-y divide-gray-200">
          {bids.map((bid, index) => (
            <li key={index} className="py-4 flex justify-between items-center">
              <div>
                <p className="font-semibold">{bid.auction?.title}</p>
                <p className="text-sm text-gray-500">
                  Placed: ${bid.amount} on {new Date(bid.createdAt).toLocaleString()}
                </p>
              </div>
              <div>
                {bid.isWinner ? (
                  <button
                    onClick={() => navigate(`/checkout/${bid.auction?._id}`)}
                    className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition duration-200"
                  >
                    Checkout
                  </button>
                ) : (
                  <span className="text-gray-500 text-sm">Status: Lost</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MyBids;
