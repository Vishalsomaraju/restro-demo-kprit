import { configureStore } from "@reduxjs/toolkit";
import cartReducers from "./store/CartSlice";

// Creates the main shared storage box for the app so any page can read or update the cart
const store = configureStore({
  reducer: {
    cart: cartReducers,
  },
});

export default store;
