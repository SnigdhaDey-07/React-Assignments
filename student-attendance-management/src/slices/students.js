
import {
  createSlice,
  createEntityAdapter,
  createAsyncThunk,
  createSelector,
} from "@reduxjs/toolkit";

const initialStudents = [
  { id: "STU1001", name: "Aarav Sharma", department: "Computer Science", semester: "6", section: "A", email: "aarav@college.edu" },
  { id: "STU1002", name: "Ananya Das", department: "Information Technology", semester: "6", section: "A", email: "ananya@college.edu" },
  { id: "STU1003", name: "Rohan Sen", department: "Computer Science", semester: "4", section: "B", email: "rohan@college.edu" },
  { id: "STU1004", name: "Ishita Roy", department: "Electronics", semester: "6", section: "B", email: "ishita@college.edu" },
  { id: "STU1005", name: "Kabir Mukherjee", department: "Information Technology", semester: "4", section: "A", email: "kabir@college.edu" },
  { id: "STU1006", name: "Meera Ghosh", department: "Computer Science", semester: "2", section: "A", email: "meera@college.edu" },
  { id: "STU1007", name: "Aditya Bose", department: "Electronics", semester: "4", section: "B", email: "aditya@college.edu" },
  { id: "STU1008", name: "Diya Chatterjee", department: "Computer Science", semester: "6", section: "A", email: "diya@college.edu" },
];

const adapter = createEntityAdapter({
  selectId: (student) => student.id,
});

export const fetchStudents = createAsyncThunk(
  "students/fetchStudents",
  async () => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return initialStudents;
  }
);

const studentsSlice = createSlice({
  name: "students",
  initialState: adapter.getInitialState({
    status: "idle",
    error: null,
  }),
  reducers: {
    addStudent: adapter.addOne,
    updateStudent: (state, action) => {
      adapter.updateOne(state, {
        id: action.payload.id,
        changes: action.payload,
      });
    },
    deleteStudent: adapter.removeOne,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStudents.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchStudents.fulfilled, (state, action) => {
        if (state.ids.length === 0) {
          adapter.setAll(state, action.payload);
        }
        state.status = "succeeded";
      })
      .addCase(fetchStudents.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export const {
  addStudent,
  updateStudent,
  deleteStudent,
} = studentsSlice.actions;

export const studentSelectors = adapter.getSelectors(
  (state) => state.students
);

export const selectAllStudents = studentSelectors.selectAll;
export const selectStudentCount = studentSelectors.selectTotal;

export const selectFilteredStudents = createSelector(
  [
    selectAllStudents,
    (state) => state.filters,
  ],
  (students, filters) =>
    students.filter((student) => {
      const search = filters.search.toLowerCase();

      return (
        (student.name.toLowerCase().includes(search) ||
          student.id.toLowerCase().includes(search)) &&
        (!filters.department ||
          student.department === filters.department) &&
        (!filters.semester ||
          student.semester === filters.semester) &&
        (!filters.section ||
          student.section === filters.section)
      );
    })
);

export default studentsSlice.reducer;
