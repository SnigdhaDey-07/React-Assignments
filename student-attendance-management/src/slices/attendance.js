
import {
  createSlice,
  createAsyncThunk,
  createSelector,
} from "@reduxjs/toolkit";

export const STATUS = {
  PRESENT: "P",
  ABSENT: "A",
  PLACED: "PL",
  ENGAGEMENT: "E",
};

const today = new Date().toISOString().slice(0, 10);

const initialRecords = [
  { id: "1", studentId: "STU1001", subjectId: "SUB01", date: today, status: "P" },
  { id: "2", studentId: "STU1002", subjectId: "SUB01", date: today, status: "P" },
  { id: "3", studentId: "STU1003", subjectId: "SUB01", date: today, status: "A" },
  { id: "4", studentId: "STU1004", subjectId: "SUB02", date: today, status: "E" },
  { id: "5", studentId: "STU1005", subjectId: "SUB01", date: today, status: "PL" },
];

export const saveAttendance = createAsyncThunk(
  "attendance/saveAttendance",
  async (records) => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return records;
  }
);

const upsertRecord = (state, record) => {
  const index = state.records.findIndex(
    (item) =>
      item.studentId === record.studentId &&
      item.subjectId === record.subjectId &&
      item.date === record.date
  );

  if (index >= 0) {
    state.records[index].status = record.status;
  } else {
    state.records.push({
      ...record,
      id: `${record.studentId}-${record.subjectId}-${record.date}`,
    });
  }
};

const attendanceSlice = createSlice({
  name: "attendance",
  initialState: {
    records: initialRecords,
    status: "idle",
    error: null,
    threshold: 75,
  },
  reducers: {
    markAttendance: (state, action) => {
      upsertRecord(state, action.payload);
    },
    markManyAttendance: (state, action) => {
      action.payload.forEach((record) =>
        upsertRecord(state, record)
      );
    },
    setThreshold: (state, action) => {
      state.threshold = Number(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(saveAttendance.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(saveAttendance.fulfilled, (state, action) => {
        action.payload.forEach((record) =>
          upsertRecord(state, record)
        );
        state.status = "succeeded";
      })
      .addCase(saveAttendance.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export const {
  markAttendance,
  markManyAttendance,
  setThreshold,
} = attendanceSlice.actions;

export const selectAttendanceRecords = (state) =>
  state.attendance.records;

export const selectAttendanceStats = createSelector(
  [selectAttendanceRecords],
  (records) => ({
    total: records.length,
    present: records.filter((r) => r.status === "P").length,
    absent: records.filter((r) => r.status === "A").length,
    placed: records.filter((r) => r.status === "PL").length,
    engagement: records.filter((r) => r.status === "E").length,
  })
);

export const selectAttendanceByStudent = createSelector(
  [selectAttendanceRecords],
  (records) => {
    const result = {};

    records.forEach((record) => {
      if (!result[record.studentId]) {
        result[record.studentId] = {
          total: 0,
          attended: 0,
        };
      }

      if (record.status !== "PL") {
        result[record.studentId].total += 1;
      }

      if (record.status === "P" || record.status === "E") {
        result[record.studentId].attended += 1;
      }
    });

    return result;
  }
);

export default attendanceSlice.reducer;
