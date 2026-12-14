
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  search: "",
  department: "",
  semester: "",
  section: "",
  subjectId: "SUB01",
  date: new Date().toISOString().slice(0, 10),
  reportStudent: "",
  reportSubject: "",
  fromDate: "",
  toDate: "",
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setFilter: (state, action) => {
      state[action.payload.key] = action.payload.value;
    },
    setFilters: (state, action) => {
      Object.assign(state, action.payload);
    },
    resetFilters: () => initialState,
  },
});

export const {
  setFilter,
  setFilters,
  resetFilters,
} = filtersSlice.actions;

export default filtersSlice.reducer;
