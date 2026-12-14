
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { loadOrders } from "../utils/storage";

export const placeOrder = createAsyncThunk(
  "orders/placeOrder",
  async (orderDetails) => {
    await new Promise((resolve) =>
      setTimeout(resolve, 900)
    );

    return {
      ...orderDetails,
      id: `LX-${Date.now().toString().slice(-8)}`,
      createdAt: new Date().toISOString(),
      status: "Confirmed",
    };
  }
);

const ordersSlice = createSlice({
  name: "orders",

  initialState: {
    items: loadOrders(),
    status: "idle",
    error: null,
    latestOrder: null,
  },

  reducers: {
    clearLatestOrder(state) {
      state.latestOrder = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(placeOrder.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(placeOrder.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.latestOrder = action.payload;
        state.items.unshift(action.payload);
      })

      .addCase(placeOrder.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export const { clearLatestOrder } = ordersSlice.actions;

export default ordersSlice.reducer;

export const selectOrders = (state) =>
  state.orders.items;
