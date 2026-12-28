import { createSlice } from "@reduxjs/toolkit";
import { coupons } from "../data/coupon";

const couponSlice = createSlice({
  name: "coupon",
  initialState: {
    code: "",
    discount: 0,
    applied: false,
    message: "",
  },
  reducers: {
    applyCoupon: (state, action) => {
      const finalCuponCode = action.payload.toUpperCase();

      if (finalCuponCode in coupons) {
        state.code = finalCuponCode;
        state.discount = coupons[finalCuponCode];
        state.applied = true;
        state.message = `Coupon "${finalCuponCode}" applied! You got ${coupons[finalCuponCode]}% off.`;
      } else {
        state.message = `Invalid coupon code.`;
      }
    },
    resetCoupon: (state) => {
      state.code = "";
      state.discount = 0;
      state.applied = false;
      state.message = "";
    },
  },
});

//Export the reducers
export const { applyCoupon, resetCoupon } = couponSlice.actions;

//Export the slice
export default couponSlice.reducer;
