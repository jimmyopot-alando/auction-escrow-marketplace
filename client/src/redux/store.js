// client/src/redux/store.js

import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import auctionReducer from './auctionSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    auctions: auctionReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // disable if storing non-serializable data like sockets
    }),
  devTools: process.env.NODE_ENV !== 'production',
});

export default store;
