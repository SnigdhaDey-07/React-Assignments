
import { createSlice, createSelector } from "@reduxjs/toolkit";
import { loadCart } from "../utils/storage";

const cartSlice = createSlice({
  name: "cart",

  initialState: {
    items: loadCart(),
  },

  reducers: {
    addToCart(state, action) {
      const product = action.payload;

      const existing = state.items.find(
        (item) => item.id === product.id
      );

      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({
          ...product,
          quantity: 1,
        });
      }
    },

    setQuantity(state, action) {
      const { id, quantity } = action.payload;

      const item = state.items.find(
        (entry) => entry.id === id
      );

      if (item) {
        if (quantity <= 0) {
          state.items = state.items.filter(
            (entry) => entry.id !== id
          );
        } else {
          item.quantity = Math.min(99, quantity);
        }
      }
    },

    removeFromCart(state, action) {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    clearCart(state) {
      state.items = [];
    },
  },
});

export const {
  addToCart,
  setQuantity,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;

export const selectCartItems = (state) =>
  state.cart.items;

export const selectCartCount = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce(
      (sum, item) => sum + item.quantity,
      0
    )
);

export const selectSubtotal = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    )
);

export const selectDiscount = createSelector(
  [selectSubtotal],
  (subtotal) =>
    subtotal >= 150 ? subtotal * 0.1 : 0
);

export const selectTax = createSelector(
  [selectSubtotal, selectDiscount],
  (subtotal, discount) =>
    (subtotal - discount) * 0.05
);

export const selectTotal = createSelector(
  [selectSubtotal, selectDiscount, selectTax],
  (subtotal, discount, tax) =>
    subtotal - discount + tax
);
