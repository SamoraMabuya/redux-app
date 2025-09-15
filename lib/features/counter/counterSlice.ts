import { createSlice } from "@reduxjs/toolkit";

interface CounterState {
  value: number;
}

const initialState: CounterState = {
  value: 0,
};

const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    // second arg (action) is optional
    increment: (state) => {
      state.value += 1;
    },
  },
});

export default counterSlice.reducer;
