import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../axios";


// Get Tasks
export const getTasks = createAsyncThunk(
  "tasks/getTasks",
  async () => {
    const response = await API.get("/tasks");
    return response.data.data;
  }
);


// Create Task
export const createTask = createAsyncThunk(
  "tasks/createTask",
  async (data) => {
    const response = await API.post(
      "/tasks",
      data
    );
    return response.data.data;
  }
);


// Update Task
export const updateTask = createAsyncThunk(
  "tasks/updateTask",
  async ({ id, data }) => {
    const response = await API.patch(
      `/tasks/${id}`,
      data
    );
    return response.data.data;
  }
);


// Delete Task
export const deleteTask = createAsyncThunk(
  "tasks/deleteTask",
  async (id) => {

    await API.delete(`/tasks/${id}`);

    return id;

  }
);

export const getTaskAnalytics = createAsyncThunk(
  "tasks/getTaskAnalytics",
  async (_, { rejectWithValue }) => {
    try {
      const response = await API.get(
        "/tasks/analytics/me"
      );
      return response.data.data;

    } catch (error) {

      return rejectWithValue(
        error.response?.data
      );

    }
  }
);
const initialState = {
  tasks: [],
  analytics: null,
  loading: false,
  error: null
};

const taskSlice = createSlice({
  name: "tasks",
  initialState: initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(getTasks.pending, (state) => {
        state.loading = true;
      })

      .addCase(getTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload;
      })

      .addCase(createTask.fulfilled, (state, action) => {
        state.tasks.push(action.payload);
      })

      .addCase(updateTask.fulfilled, (state, action) => {

        const index = state.tasks.findIndex(
          task => task._id === action.payload._id
        );

        state.tasks[index] = action.payload;

      })

      .addCase(deleteTask.fulfilled, (state, action) => {

        state.tasks = state.tasks.filter(
          task => task._id !== action.payload
        );

      })

      .addCase(
        getTaskAnalytics.pending,
        (state) => {
          state.loading = true;
        }
      )

      .addCase(
        getTaskAnalytics.fulfilled,
        (state, action) => {
          state.loading = false;
          state.analytics = action.payload;
        }
      )

      .addCase(
        getTaskAnalytics.rejected,
        (state, action) => {
          state.loading = false;
          state.error = action.payload;
        }
      )

  }

});

export default taskSlice.reducer;