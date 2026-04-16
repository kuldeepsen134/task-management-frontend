import { combineReducers } from "@reduxjs/toolkit";

import auth from "./slices/authSlice";
import tasks from "./slices/taskSlice";
import users from "./slices/userSlice";

export default combineReducers({
  auth,
  tasks,
  users
});