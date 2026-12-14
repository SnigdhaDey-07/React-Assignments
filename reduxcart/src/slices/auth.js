
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { loadSession } from "../utils/storage";

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ email, password }, { rejectWithValue }) => {
    await new Promise((resolve) =>
      setTimeout(resolve, 500)
    );

    if (
      !email?.includes("@") ||
      !password ||
      password.length < 4
    ) {
      return rejectWithValue(
        "Enter a valid email and a password with at least 4 characters."
      );
    }

    return {
      name: email.split("@")[0],
      email,
    };
  }
);

const authSlice = createSlice({
  name: "auth",

  initialState: {
    user: loadSession(),
    status: "idle",
    error: null,
  },

  reducers: {
    logout(state) {
      state.user = null;
      state.status = "idle";
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload;
      })

      .addCase(loginUser.rejected, (state, action) => {
        state.status = "failed";
        state.error =
          action.payload || "Login failed.";
      });
  },
});

export const { logout } = authSlice.actions;

export default authSlice.reducer;

export const selectUser = (state) =>
  state.auth.user;
