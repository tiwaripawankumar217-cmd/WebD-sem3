import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/cart/cartslice";
import uiReducer from "../features/ui/uiSlice";
import filterReducer from "../features/ui/filterSlice"

// ONE store for the whole app, with multiple slices inside
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    ui: uiReducer,
    filter:filterReducer,
  },
});
