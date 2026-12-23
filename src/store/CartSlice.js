import { createSlice } from "@reduxjs/toolkit";

// Holds the list of items in the cart and the rules for changing them
let cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    // Adds a dish to the cart, or increases its count by 1 if it is already there
    addToCart: (state, action) => {
      let existingItem = state.find(
        (item) =>
          item.id === action.payload.id || item.name === action.payload.name,
      );
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.push({ ...action.payload, quantity: 1 });
      }
    },
    // Increases the quantity of a dish already in the cart by 1
    incrementQuantity: (state, action) => {
      let existingItem = state.find(
        (item) => item.id === action.payload || item.name === action.payload,
      );
      if (existingItem) {
        existingItem.quantity += 1;
      }
    },
    // Lowers the quantity by 1, or removes the dish completely if only 1 was left
    decrementQuantity: (state, action) => {
      let index = state.findIndex(
        (item) => item.id === action.payload || item.name === action.payload,
      );
      if (index !== -1) {
        if (state[index].quantity > 1) {
          state[index].quantity -= 1;
        } else {
          state.splice(index, 1);
        }
      }
    },
    // Deletes a specific dish from the cart no matter how many were added
    removeFromCart: (state, action) => {
      return state.filter(
        (item) => item.id !== action.payload && item.name !== action.payload,
      );
    },
    // Empties the entire cart back to zero items at once
    clearCart: () => {
      return [];
    },
  },
});

export const {
  addToCart,
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
