import { configureStore } from "@reduxjs/toolkit";
import cartReducers from "./store/CartSlice";

const store = configureStore({
  reducer: {
    cart: cartReducers,
  },
});

export default store;
