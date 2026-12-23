import { configureStore } from "@reduxjs/toolkit";
import BookSlice from "./features/BookSlice";

export const store=configureStore({
    reducer:{book:BookSlice}
});