import { configureStore } from "@reduxjs/toolkit";
import cartReducers from "./store/CartSlice";
import couponReducers from "./store/CouponSlice";

// Creates the main shared storage box for the app so any page can read or update the cart
const store = configureStore({
  reducer: {
    cart: cartReducers,
    cupon: couponReducers,
  },
});

export default store;
