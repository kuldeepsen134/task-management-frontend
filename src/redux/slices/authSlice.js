import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../axios";

export const login = createAsyncThunk(
  "auth/login",
  async (data) => {

    const response = await API.post(
      "/auth/login",
      data
    );

    localStorage.setItem(
      "token",
      response.data.data.token
    );

    return response.data.data;
  }
);

const slice = createSlice({

  name: "auth",

  initialState: {
    user: null,
    loading: false
  },

  reducers: {

    logout: (state) => {
      state.user = null;
      localStorage.removeItem("token");
    }

  },

  extraReducers: (builder) => {

    builder

      .addCase(login.pending, (state) => {
        state.loading = true;
      })

      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
      });

  }

});

export const { logout } = slice.actions;

export default slice.reducer;