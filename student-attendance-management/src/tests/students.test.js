
import { describe, it, expect } from "vitest";
import reducer, {
  addStudent,
  updateStudent,
  deleteStudent,
} from "../slices/students";

const student = {
  id: "STU9001",
  name: "Test Student",
  department: "Computer Science",
  semester: "6",
  section: "A",
  email: "test@college.edu",
};

describe("Students reducer", () => {
  it("adds a student", () => {
    const state = reducer(undefined, addStudent(student));
    expect(state.entities.STU9001.name).toBe("Test Student");
  });

  it("updates a student", () => {
    const first = reducer(undefined, addStudent(student));
    const next = reducer(first, updateStudent({
      ...student,
      name: "Updated Student",
    }));

    expect(next.entities.STU9001.name).toBe("Updated Student");
  });

  it("deletes a student", () => {
    const first = reducer(undefined, addStudent(student));
    const next = reducer(first, deleteStudent("STU9001"));

    expect(next.entities.STU9001).toBeUndefined();
  });
});
