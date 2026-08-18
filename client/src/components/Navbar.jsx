// client/src/components/Navbar.jsx

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logoutUser } from '../redux/authSlice';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate('/login');
  };

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">AuctionApp</h1>
      <ul className="flex space-x-6">
        <li><Link to="/" className="hover:text-blue-400">Home</Link></li>
        <li><Link to="/my-bids" className="hover:text-blue-400">My Bids</Link></li>
        {user && user.role === 'seller' && (
          <li><Link to="/seller-dashboard" className="hover:text-blue-400">Seller Dashboard</Link></li>
        )}
        {isAuthenticated ? (
          <>
            <li><Link to="/profile" className="hover:text-blue-400">Profile</Link></li>
            <li>
              <button
                onClick={handleLogout}
                className="bg-red-600 px-3 py-1 rounded hover:bg-red-700 transition duration-200"
              >
                Logout
              </button>
            </li>
          </>
        ) : (
          <>
            <li><Link to="/login" className="hover:text-blue-400">Login</Link></li>
            <li><Link to="/register" className="hover:text-blue-400">Register</Link></li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
