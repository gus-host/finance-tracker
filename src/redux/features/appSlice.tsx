// "use client";
import { createSlice } from "@reduxjs/toolkit";

const date = new Date();

const initialState = {
  monthYear: localStorage?.getItem?.("monthYear")
    ? JSON.parse(localStorage.getItem("monthYear") as string)
    : {
        month: date.getMonth() - 1,
        year: date.getFullYear(),
      },
  user: localStorage?.getItem?.("userData")
    ? JSON.parse(localStorage.getItem("userData") as string)
    : null,
};

const appSlice = createSlice({
  name: "appSlice",
  initialState,
  reducers: {
    setMonthYear: (state, action) => {
      state.monthYear = action.payload;
    },
    setUser: (state, action) => {
      state.user = action.payload;
    },
  },
});

export const { setMonthYear, setUser } = appSlice.actions;

export default appSlice.reducer;
