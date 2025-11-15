import { createSlice } from "@reduxjs/toolkit"

const initProState = {
    productsArray: localStorage.getItem("products") || []
}

const proSlice = createSlice({
    name: "pro",
    initialState: initProState,
    reducers: {
        putOnLS: (state, action) => {
            localStorage.setItem("products", JSON.parse(action.payload))
            state.productsArray = action.payload
        }

    }
})
export const { putOnLS } = proSlice.actions
export default proSlice.reducer
