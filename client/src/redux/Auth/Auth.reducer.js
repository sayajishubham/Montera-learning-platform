import { createSlice } from "@reduxjs/toolkit";

const AuthReducer = createSlice({
    name: "Auth",
    initialState: {
        user: null,
        isAdmin: false,
        isAuthenticated: false,
        isLoading: false,
        isError: false,
        ErrorMessage: ""
    },
    reducers: {

        UserLoginStart: (state, action) => {
            state.isLoading = true
        },
        UserLoginSuccess: (state, action) => {
            state.user = action.payload.user;
            state.isAdmin = action.payload.isAdmin;
            state.isAuthenticated = true;
            state.isLoading = false;
        },
        UserLoginFailed: (state, action) => {
            state.isError = true
            state.isLoading = false
        },
        UserLogout: (state, action) => {
            state.user = null;
            state.isAdmin = false;
            state.isAuthenticated = false
        },

        // set user obly
        SetUser: (state, action) => {
            state.user = action.payload
        }

    }
})
export const { UserLoginFailed, UserLoginStart, UserLoginSuccess, UserLogout, SetUser } = AuthReducer.actions
export default AuthReducer.reducer