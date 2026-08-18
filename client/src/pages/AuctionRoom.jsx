// client/src/pages/AuctionRoom.jsx

import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import io from 'socket.io-client';
import api from '../api/axiosConfig';
import useAuth from '../hooks/useAuth';
import BidForm from '../components/BidForm';

const AuctionRoom = () => {
  const { id } = useParams(); // auction ID from URL
  const { user } = useAuth();

  const [socket, setSocket] = useState(null);
  const [auction, setAuction] = useState(null);
  const [bids, setBids] = useState([]);
  const [winner, setWinner] = useState(null);

  // Fetch auction details
  useEffect(() => {
    const fetchAuction = async () => {
      try {
        const { data } = await api.get(`/auctions/${id}`);
        setAuction(data);
        setBids(data.bids || []);
      } catch (error) {
        console.error('Error fetching auction:', error);
      }
    };
    fetchAuction();
  }, [id]);

  // Connect to Socket.io
  useEffect(() => {
    const newSocket = io(process.env.REACT_APP_API_URL || 'http://localhost:5000');
    setSocket(newSocket);

    // Join auction room
    newSocket.emit('join-auction', { auctionId: id, userId: user?._id });

    // Listen for new bids
    newSocket.on('new-bid', (bid) => {
      setBids((prev) => [...prev, bid]);
      setAuction((prev) => ({ ...prev, currentBid: bid.amount }));
    });

    // Listen for auction end
    newSocket.on('auction-ended', (data) => {
      setWinner(data.winner);
    });

    return () => {
      newSocket.disconnect();
    };
  }, [id, user]);

  if (!auction) {
    return <p className="text-center mt-10">Loading auction details...</p>;
  }

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-md rounded px-8 py-6 mt-10">
      <h2 className="text-2xl font-bold mb-4 text-center">{auction.title}</h2>
      <p className="text-gray-600 mb-4">{auction.description}</p>

      <div className="mb-4">
        <strong>Current Bid:</strong> ${auction.currentBid}
      </div>
      <div className="mb-4">
        <strong>Ends:</strong> {new Date(auction.endTime).toLocaleString()}
      </div>

      {/* Bid Form */}
      {!winner && <BidForm auctionId={id} socket={socket} />}

      {/* Bids List */}
      <h3 className="text-xl font-semibold mt-6 mb-2">Bids</h3>
      <ul className="divide-y divide-gray-200">
        {bids.map((bid, index) => (
          <li key={index} className="py-2 flex justify-between">
            <span>{bid.user?.name || 'Anonymous'}</span>
            <span className="font-bold">${bid.amount}</span>
          </li>
        ))}
      </ul>

      {/* Winner Announcement */}
      {winner && (
        <div className="mt-6 bg-green-100 text-green-700 p-4 rounded text-center">
          Auction ended! Winner: <strong>{winner.name}</strong> with ${winner.amount}
        </div>
      )}
    </div>
  );
};

export default AuctionRoom;
