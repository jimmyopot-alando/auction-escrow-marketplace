// client/src/pages/Profile.jsx

import React from 'react';
import useAuth from '../hooks/useAuth';

const Profile = () => {
  const { user, logout, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto bg-white shadow-md rounded px-8 py-6 mt-10 text-center">
        <h2 className="text-2xl font-bold mb-4">Profile</h2>
        <p className="text-gray-600">You are not logged in. Please log in to view your profile.</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto bg-white shadow-md rounded px-8 py-6 mt-10">
      <h2 className="text-2xl font-bold mb-6 text-center">My Profile</h2>

      <div className="mb-4">
        <p className="text-gray-700"><strong>Name:</strong> {user?.name}</p>
      </div>

      <div className="mb-4">
        <p className="text-gray-700"><strong>Email:</strong> {user?.email}</p>
      </div>

      <div className="mb-4">
        <p className="text-gray-700"><strong>Role:</strong> {user?.role || 'User'}</p>
      </div>

      <button
        onClick={logout}
        className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700 transition duration-200 mt-4"
      >
        Logout
      </button>
    </div>
  );
};

export default Profile;
