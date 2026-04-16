import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../axios";


// Get All Users
export const getUsers = createAsyncThunk(
  "users/getUsers",
  async () => {

    const response = await API.get("/users");

    return response.data.data;

  }
);


// Get Profile
export const getProfile = createAsyncThunk(
  "users/getProfile",
  async () => {

    const response = await API.get("/users/me");

    return response.data.data;

  }
);


// Update Profile
export const updateUser = createAsyncThunk(
  "users/updateUser",
  async (data) => {

    const response = await API.patch(
      "/users/me",
      data
    );

    return response.data.data;

  }
);


const userSlice = createSlice({

  name: "users",

  initialState: {

    users: [],
    profile: null,
    loading: false

  },

  reducers: {},

  extraReducers: (builder) => {

    builder

      .addCase(getUsers.pending, (state) => {
        state.loading = true;
      })

      .addCase(getUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })

      .addCase(getProfile.fulfilled, (state, action) => {
        state.profile = action.payload;
      })

      .addCase(updateUser.fulfilled, (state, action) => {
        state.profile = action.payload;
      });

  }

});

export default userSlice.reducer;