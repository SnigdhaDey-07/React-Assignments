
import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Plus, Pencil, Trash2, Download } from "lucide-react";

import {
  addStudent,
  updateStudent,
  deleteStudent,
  selectAllStudents,
} from "../slices/students";
import { setFilter } from "../slices/filters";
import FilterBar from "../components/FilterBar";
import StudentForm from "../components/StudentForm";

export default function Students() {
  const dispatch = useDispatch();
  const students = useSelector(selectAllStudents);
  const filters = useSelector((state) => state.filters);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  const filteredStudents = useMemo(() => {
    const search = filters.search.toLowerCase();

    return students.filter((student) =>
      (student.name.toLowerCase().includes(search) ||
        student.id.toLowerCase().includes(search)) &&
      (!filters.department || student.department === filters.department) &&
      (!filters.semester || student.semester === filters.semester) &&
      (!filters.section || student.section === filters.section)
    );
  }, [students, filters]);

  const saveStudent = (student) => {
    if (editingStudent) {
      dispatch(updateStudent(student));
    } else if (students.some((item) => item.id === student.id)) {
      alert("This student ID already exists.");
      return;
    } else {
      dispatch(addStudent(student));
    }

    setModalOpen(false);
    setEditingStudent(null);
  };

  const exportStudents = () => {
    const headers = ["ID", "Name", "Department", "Semester", "Section", "Email"];
    const rows = filteredStudents.map((s) =>
      [s.id, s.name, s.department, s.semester, s.section, s.email]
        .map((value) => `"${String(value).replaceAll('"', '""')}"`)
        .join(",")
    );

    const blob = new Blob(
      ["\uFEFF" + [headers.join(","), ...rows].join("\n")],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "attendix-students.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page-stack">
      <div className="page-heading-row">
        <div>
          <span className="eyebrow">CAMPUS DIRECTORY</span>
          <h1>Students</h1>
          <p>Manage student profiles and academic information.</p>
        </div>

        <div className="heading-actions">
          <button className="btn-secondary" onClick={exportStudents}>
            <Download size={16} /> Export
          </button>
          <button
            className="btn-primary"
            onClick={() => {
              setEditingStudent(null);
              setModalOpen(true);
            }}
          >
            <Plus size={17} /> Add student
          </button>
        </div>
      </div>

      <div className="mini-stats">
        <div><strong>{students.length}</strong><span>Registered students</span></div>
        <div><strong>{new Set(students.map((s) => s.department)).size}</strong><span>Departments</span></div>
        <div><strong>{new Set(students.map((s) => s.semester)).size}</strong><span>Active semesters</span></div>
      </div>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <h3>Student directory</h3>
            <p>{filteredStudents.length} students found</p>
          </div>
        </div>

        <FilterBar
          filters={filters}
          onChange={(key, value) =>
            dispatch(setFilter({ key, value }))
          }
        />

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>STUDENT</th><th>STUDENT ID</th><th>DEPARTMENT</th>
                <th>SEMESTER</th><th>SECTION</th><th>EMAIL</th><th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>
                    <div className="student-cell">
                      <div className="student-avatar">
                        {student.name.split(" ").map((word) => word[0]).slice(0, 2).join("")}
                      </div>
                      <strong>{student.name}</strong>
                    </div>
                  </td>
                  <td>{student.id}</td>
                  <td>{student.department}</td>
                  <td>Semester {student.semester}</td>
                  <td>{student.section}</td>
                  <td>{student.email}</td>
                  <td>
                    <div className="row-actions">
                      <button
                        className="icon-btn"
                        title="Edit student"
                        onClick={() => {
                          setEditingStudent(student);
                          setModalOpen(true);
                        }}
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        className="icon-btn danger"
                        title="Delete student"
                        onClick={() => {
                          if (window.confirm(`Delete ${student.name}?`)) {
                            dispatch(deleteStudent(student.id));
                          }
                        }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredStudents.length === 0 && (
            <div className="empty-state">No students found. Try changing your filters.</div>
          )}
        </div>
      </section>

      <StudentForm
        key={modalOpen ? (editingStudent?.id ?? "new") : "closed"}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={saveStudent}
        student={editingStudent}
      />
    </div>
  );
}
