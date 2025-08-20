import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getCamperById } from "../../api/campersApi";

export const fetchCamperById = createAsyncThunk(
    "camperDetails/fetchById",
    async (id) => await getCamperById(id)
);

const camperDetailsSlice = createSlice({
    name: "camperDetails",
    initialState: { entity: null, status: "idle", error: null },
    reducers: { clearDetails: (s) => { s.entity = null; s.status = "idle"; s.error = null; } },
    extraReducers: (b) => {
        b.addCase(fetchCamperById.pending, (s) => { s.status = "loading"; s.error = null; })
            .addCase(fetchCamperById.fulfilled, (s, a) => { s.entity = a.payload; s.status = "succeeded"; })
            .addCase(fetchCamperById.rejected, (s, a) => { s.status = "failed"; s.error = a.error.message; });
    },
});

export const { clearDetails } = camperDetailsSlice.actions;
export default camperDetailsSlice.reducer;
