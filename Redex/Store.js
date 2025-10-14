import { configureStore } from "@reduxjs/toolkit";
import userSlice from "../Redex/UserSlice.js"
import wereHouseSlice from "../Redex/WereHouseSlice.js"

const store = configureStore({
    reducer: {
        user: userSlice,
        werehouse: wereHouseSlice
    }
})

export default store