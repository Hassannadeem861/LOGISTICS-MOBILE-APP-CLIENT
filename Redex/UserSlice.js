import { createSlice } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";


const initialState = {
    currentUser: null,
}


const userSlice = createSlice({
    name: "user",
    initialState,

    reducers: {

        login: (state, action) => {
            console.log("Login action: ", action.payload);

            state.currentUser = action.payload; // contains name, email, role, token
            AsyncStorage.setItem("user", JSON.stringify(action.payload));

        },

        logout: (state, action) => {
            console.log("Logout action: ", action);

            state.currentUser = null;
            AsyncStorage.removeItem("user")
        }
    }
})

export const { login, logout } = userSlice.actions
export default userSlice.reducer