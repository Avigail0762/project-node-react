import { createSlice } from "@reduxjs/toolkit"

const initAuthState = {
    token: localStorage.getItem("token") || "",
    isUserloggedIn: localStorage.getItem("item") ? true : false,
}

const authSlice = createSlice({
    name: "auth",
    initialState: initAuthState,
    reducers: {
        setToken: (state, action)=>{
            console.log(action.payload);
            state.token = action.payload.accessToken
            state.isUserloggedIn = true
            console.log(state.token);
            localStorage.setItem("token", state.token)
        }, 
        clearToken : (state)=>{
            state.token = ""
            state.isUserloggedIn = false
            localStorage.removeItem("token")
        }
    }
})

export const {setToken, clearToken, getToken} = authSlice.actions
export default authSlice.reducer