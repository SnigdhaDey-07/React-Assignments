
import { describe, it, expect } from "vitest";
import { selectAttendanceByStudent } from "../slices/attendance";

describe("Attendance selectors", () => {
  it("calculates individual attendance totals", () => {
    const state = {
      attendance: {
        records: [
          { studentId: "STU1", status: "P" },
          { studentId: "STU1", status: "A" },
          { studentId: "STU1", status: "E" },
          { studentId: "STU1", status: "PL" },
        ],
      },
    };

    const result = selectAttendanceByStudent(state);

    expect(result.STU1).toEqual({
      total: 3,
      attended: 2,
    });
  });
});
