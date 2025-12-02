import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import { todoApi } from "./todoApi";

export const store = configureStore({
  reducer: {
    user: userReducer,
    [todoApi.reducerPath]: todoApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(todoApi.middleware),
});

export default store;
