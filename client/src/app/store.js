import { configureStore } from "@reduxjs/toolkit"
import apiSlice from "./apiSlice"
import authSlice from "../features/auth/authSlice"
import proSlice from "../features/products/proSlice"

const store = configureStore({
    reducer: {
        [apiSlice.reducerPath]: apiSlice.reducer,
        auth: authSlice,
        products: proSlice
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(apiSlice.middleware),
    devTools: true
})

export default store