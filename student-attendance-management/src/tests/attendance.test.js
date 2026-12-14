
import { describe, it, expect } from "vitest";
import reducer, {
  markAttendance,
  selectAttendanceStats,
} from "../slices/attendance";

describe("Attendance reducer", () => {
  it("marks attendance", () => {
    const initial = {
      records: [],
      status: "idle",
      error: null,
      threshold: 75,
    };

    const next = reducer(
      initial,
      markAttendance({
        studentId: "STU1",
        subjectId: "SUB1",
        date: "2026-12-14",
        status: "P",
      })
    );

    expect(next.records).toHaveLength(1);
    expect(next.records[0].status).toBe("P");
  });

  it("updates rather than duplicates the same entry", () => {
    const initial = {
      records: [{
        id: "one",
        studentId: "STU1",
        subjectId: "SUB1",
        date: "2026-12-14",
        status: "P",
      }],
      status: "idle",
      error: null,
      threshold: 75,
    };

    const next = reducer(
      initial,
      markAttendance({
        studentId: "STU1",
        subjectId: "SUB1",
        date: "2026-12-14",
        status: "A",
      })
    );

    expect(next.records).toHaveLength(1);
    expect(next.records[0].status).toBe("A");
  });

  it("calculates attendance totals", () => {
    const state = {
      attendance: {
        records: [
          { id: "1", status: "P" },
          { id: "2", status: "P" },
          { id: "3", status: "A" },
          { id: "4", status: "PL" },
          { id: "5", status: "E" },
        ],
      },
    };

    expect(selectAttendanceStats(state)).toEqual({
      total: 5,
      present: 2,
      absent: 1,
      placed: 1,
      engagement: 1,
    });
  });
});
