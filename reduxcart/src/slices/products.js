
import {
  createAsyncThunk,
  createEntityAdapter,
  createSlice,
  createSelector,
} from "@reduxjs/toolkit";

import { loadPreferences } from "../utils/storage";

const productsAdapter = createEntityAdapter();

const preferences = loadPreferences();

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch("https://fakestoreapi.com/products");

      if (!response.ok) {
        throw new Error("Unable to load products.");
      }

      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const productsSlice = createSlice({
  name: "products",

  initialState: productsAdapter.getInitialState({
    status: "idle",
    error: null,
    category: preferences.category || "all",
    search: "",
    sort: preferences.sort || "featured",
  }),

  reducers: {
    setCategory(state, action) {
      state.category = action.payload;
    },

    setSearch(state, action) {
      state.search = action.payload;
    },

    setSort(state, action) {
      state.sort = action.payload;
    },

    resetFilters(state) {
      state.category = "all";
      state.search = "";
      state.sort = "featured";
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        productsAdapter.setAll(state, action.payload);
      })

      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error =
          action.payload || action.error.message;
      });
  },
});

export const {
  setCategory,
  setSearch,
  setSort,
  resetFilters,
} = productsSlice.actions;

export default productsSlice.reducer;

const adapterSelectors = productsAdapter.getSelectors(
  (state) => state.products
);

export const selectAllProducts = adapterSelectors.selectAll;

export const selectProductById = adapterSelectors.selectById;

export const selectProductStatus = (state) =>
  state.products.status;

export const selectProductError = (state) =>
  state.products.error;

export const selectCategory = (state) =>
  state.products.category;

export const selectSearch = (state) =>
  state.products.search;

export const selectSort = (state) =>
  state.products.sort;

export const selectFilteredProducts = createSelector(
  [
    selectAllProducts,
    selectCategory,
    selectSearch,
    selectSort,
  ],
  (products, category, search, sort) => {
    let result = products.filter((product) => {
      const categoryMatch =
        category === "all" || product.category === category;

      const searchMatch = (
        `${product.title} ${product.description} ${product.category}`
      )
        .toLowerCase()
        .includes(search.toLowerCase());

      return categoryMatch && searchMatch;
    });

    if (sort === "price-low") {
      result = [...result].sort(
        (a, b) => a.price - b.price
      );
    }

    if (sort === "price-high") {
      result = [...result].sort(
        (a, b) => b.price - a.price
      );
    }

    if (sort === "rating") {
      result = [...result].sort(
        (a, b) =>
          (b.rating?.rate || 0) -
          (a.rating?.rate || 0)
      );
    }

    return result;
  }
);
