
import { createSlice } from "@reduxjs/toolkit";

const subjectsSlice = createSlice({
  name: "subjects",
  initialState: [
    {
      id: "SUB01",
      name: "Data Structures",
      code: "CS601",
      department: "Computer Science",
      semester: "6",
    },
    {
      id: "SUB02",
      name: "Database Management",
      code: "CS602",
      department: "Computer Science",
      semester: "6",
    },
    {
      id: "SUB03",
      name: "Web Technologies",
      code: "IT401",
      department: "Information Technology",
      semester: "4",
    },
    {
      id: "SUB04",
      name: "Digital Electronics",
      code: "EC402",
      department: "Electronics",
      semester: "4",
    },
  ],
  reducers: {
    addSubject: (state, action) => {
      state.push(action.payload);
    },
    updateSubject: (state, action) => {
      const index = state.findIndex(
        (subject) => subject.id === action.payload.id
      );

      if (index !== -1) {
        state[index] = action.payload;
      }
    },
    deleteSubject: (state, action) =>
      state.filter((subject) => subject.id !== action.payload),
  },
});

export const {
  addSubject,
  updateSubject,
  deleteSubject,
} = subjectsSlice.actions;

export const selectSubjects = (state) => state.subjects;

export default subjectsSlice.reducer;
