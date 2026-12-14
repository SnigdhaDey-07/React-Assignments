
import { configureStore } from "@reduxjs/toolkit";

import productsReducer from "../slices/products";
import cartReducer from "../slices/cart";
import authReducer from "../slices/auth";
import ordersReducer from "../slices/orders";

import logger from "../middleware/logger";

import {
  saveCart,
  savePreferences,
  saveSession,
  saveOrders,
} from "../utils/storage";

const persistenceMiddleware =
  (store) => (next) => (action) => {
    const result = next(action);

    const state = store.getState();

    saveCart(state.cart.items);

    savePreferences({
      category: state.products.category,
      sort: state.products.sort,
    });

    saveSession(state.auth.user);

    saveOrders(state.orders.items);

    return result;
  };

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    auth: authReducer,
    orders: ordersReducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      logger,
      persistenceMiddleware
    ),
});
