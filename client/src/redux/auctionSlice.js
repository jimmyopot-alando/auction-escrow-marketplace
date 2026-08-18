// client/src/redux/auctionSlice.js

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axiosConfig';

// Async thunks
export const fetchAuctions = createAsyncThunk(
  'auctions/fetchAuctions',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get('/auctions');
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch auctions');
    }
  }
);

export const fetchAuctionById = createAsyncThunk(
  'auctions/fetchAuctionById',
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await api.get(`/auctions/${id}`);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch auction');
    }
  }
);

export const createAuction = createAsyncThunk(
  'auctions/createAuction',
  async (auctionData, { rejectWithValue }) => {
    try {
      const { data } = await api.post('/auctions', auctionData);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create auction');
    }
  }
);

export const endAuction = createAsyncThunk(
  'auctions/endAuction',
  async (auctionId, { rejectWithValue }) => {
    try {
      const { data } = await api.post(`/auctions/${auctionId}/end`);
      return { auctionId, ...data };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to end auction');
    }
  }
);

// Slice
const auctionSlice = createSlice({
  name: 'auctions',
  initialState: {
    auctions: [],
    currentAuction: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch all auctions
      .addCase(fetchAuctions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAuctions.fulfilled, (state, action) => {
        state.loading = false;
        state.auctions = action.payload;
      })
      .addCase(fetchAuctions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch single auction
      .addCase(fetchAuctionById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAuctionById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentAuction = action.payload;
      })
      .addCase(fetchAuctionById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create auction
      .addCase(createAuction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createAuction.fulfilled, (state, action) => {
        state.loading = false;
        state.auctions.push(action.payload);
      })
      .addCase(createAuction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // End auction
      .addCase(endAuction.fulfilled, (state, action) => {
        state.auctions = state.auctions.map((auction) =>
          auction._id === action.payload.auctionId
            ? { ...auction, status: 'ended' }
            : auction
        );
      });
  },
});

export default auctionSlice.reducer;
