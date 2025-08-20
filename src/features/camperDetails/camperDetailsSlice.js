import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getCamperById } from "../../api/campersApi";
import { createDetailsSignal } from "../../api/requestControllers";

const isCanceled = (err) =>
    err?.name === "CanceledError" ||
    err?.message === "canceled" ||
    err?.code === "ERR_CANCELED";

export const fetchCamperById = createAsyncThunk(
    "camperDetails/fetchById",
    async (id) => {
        const signal = createDetailsSignal(); // скасує попередній запит деталей
        const data = await getCamperById(id, { signal });
        return data;
    }
);

const camperDetailsSlice = createSlice({
    name: "camperDetails",
    initialState: { entity: null, status: "idle", error: null },
    reducers: {
        clearDetails: (s) => {
            s.entity = null;
            s.status = "idle";
            s.error = null;
        },
    },
    extraReducers: (b) => {
        b.addCase(fetchCamperById.pending, (s) => {
            s.status = "loading";
            s.error = null;
        })
            .addCase(fetchCamperById.fulfilled, (s, a) => {
                s.entity = a.payload;
                s.status = "succeeded";
            })
            .addCase(fetchCamperById.rejected, (s, a) => {
                if (isCanceled(a.error)) {
                    s.status = "idle";
                    return;
                }
                s.status = "failed";
                s.error = a.error?.message || "Failed to load camper details";
            });
    },
});

export const { clearDetails } = camperDetailsSlice.actions;
export default camperDetailsSlice.reducer;
