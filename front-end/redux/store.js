// src/app/store.js
import { configureStore } from "@reduxjs/toolkit";
// adjust path if needed
import authSlice from "./authSlice"
import jobSlice from "./jobSlice"

export const store = configureStore({
  reducer: {
    auth: authSlice,
    job: jobSlice
  },
});
