import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Api from "../Utils/Api";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const fetchWereHouses = createAsyncThunk(
    "warehouse/fetchWereHouse",
    async (_, { rejectWithValue }) => {
        try {
            const response = await Api.get(`/api/warehouse`)
            // console.log("Response in wereHouseSlice: ", response?.data.data);

            return response?.data.data
        } catch (error) {
            return rejectWithValue(error.response.data.message || "Failed to fetch")
        }
    }
)

const initialState = {
    list: [], // Yahan warehouses ka data store hoga
    loading: false,
    error: null
}

const warehouseSlice = createSlice({
    name: "werehouse",
    initialState,
    reducers: {},


    // 📦 extraReducers: Yeh handle karta hai createAsyncThunk ke lifecycle events:
    // pending: jab request start hoti hai
    // fulfilled: jab data successfully aajaye
    // rejected: jab koi error aaye

    extraReducers: (builder) => {

        builder

            .addCase(fetchWereHouses.pending, (state) => {
                state.loading = true
                // console.log("⏳ FETCH STARTED ",);
            })

            .addCase(fetchWereHouses.fulfilled, (state, action) => {
                // console.log("✅ FETCH SUCCESS: ", action);
                state.loading = false
                state.list = action.payload
                AsyncStorage.setItem("location", JSON.stringify(action.payload))
            })


            .addCase(fetchWereHouses.rejected, (state, action) => {
                // console.log("❌ FETCH FAILED:", action);
                state.loading = false
                state.error = action.payload;

            })

    }

})

export default warehouseSlice.reducer