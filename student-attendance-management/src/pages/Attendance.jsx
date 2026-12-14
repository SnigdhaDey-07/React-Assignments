
import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Save, CalendarDays, CheckCheck } from "lucide-react";

import { selectAllStudents } from "../slices/students";
import {
  markManyAttendance,
  selectAttendanceRecords,
  STATUS,
} from "../slices/attendance";
import { selectSubjects } from "../slices/subjects";
import { setFilter } from "../slices/filters";
import AttendanceTable from "../components/AttendanceTable";

export default function Attendance() {
  const dispatch = useDispatch();
  const students = useSelector(selectAllStudents);
  const records = useSelector(selectAttendanceRecords);
  const subjects = useSelector(selectSubjects);
  const filters = useSelector((state) => state.filters);

  const [marks, setMarks] = useState({});
  const [saved, setSaved] = useState(false);

  const classStudents = useMemo(
    () =>
      students.filter(
        (student) =>
          (!filters.semester || student.semester === filters.semester) &&
          (!filters.section || student.section === filters.section) &&
          (!filters.department || student.department === filters.department)
      ),
    [students, filters.semester, filters.section, filters.department]
  );

  const existingMarks = Object.fromEntries(
    records
      .filter(
        (record) =>
          record.date === filters.date &&
          record.subjectId === filters.subjectId
      )
      .map((record) => [record.studentId, record.status])
  );

  const visibleMarks = { ...existingMarks, ...marks };

  const updateMark = (studentId, status) => {
    setMarks((previous) => ({ ...previous, [studentId]: status }));
    setSaved(false);
  };

  const markAll = (status) => {
    const next = {};
    classStudents.forEach((student) => {
      next[student.id] = status;
    });
    setMarks(next);
    setSaved(false);
  };

  const save = () => {
    const payload = classStudents
      .filter((student) => visibleMarks[student.id])
      .map((student) => ({
        studentId: student.id,
        subjectId: filters.subjectId,
        date: filters.date,
        status: visibleMarks[student.id],
      }));

    dispatch(markManyAttendance(payload));
    setMarks({});
    setSaved(true);
  };

  return (
    <div className="page-stack">
      <div className="page-heading-row">
        <div>
          <span className="eyebrow">DAILY CLASS RECORD</span>
          <h1>Attendance</h1>
          <p>Record and manage attendance for your classes.</p>
        </div>
        <button className="btn-primary" onClick={save}>
          <Save size={17} /> Save attendance
        </button>
      </div>

      <section className="panel">
        <div className="attendance-selectors">
          <label>
            <span><CalendarDays size={15} /> Class date</span>
            <input
              className="control"
              type="date"
              value={filters.date}
              onChange={(e) => dispatch(setFilter({ key: "date", value: e.target.value }))}
            />
          </label>

          <label>
            Subject
            <select
              className="control"
              value={filters.subjectId}
              onChange={(e) => dispatch(setFilter({ key: "subjectId", value: e.target.value }))}
            >
              {subjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.name} ({subject.code})
                </option>
              ))}
            </select>
          </label>

          <label>
            Semester
            <select
              className="control"
              value={filters.semester}
              onChange={(e) => dispatch(setFilter({ key: "semester", value: e.target.value }))}
            >
              <option value="">All semesters</option>
              {["1", "2", "3", "4", "5", "6", "7", "8"].map((v) => (
                <option key={v} value={v}>Semester {v}</option>
              ))}
            </select>
          </label>

          <label>
            Section
            <select
              className="control"
              value={filters.section}
              onChange={(e) => dispatch(setFilter({ key: "section", value: e.target.value }))}
            >
              <option value="">All sections</option>
              <option>A</option><option>B</option><option>C</option>
            </select>
          </label>
        </div>

        <div className="attendance-toolbar">
          <div>
            <h3>Class register</h3>
            <p>{classStudents.length} students in selected class</p>
          </div>
          <div className="bulk-actions">
            <button className="btn-secondary small" onClick={() => markAll(STATUS.PRESENT)}>
              <CheckCheck size={15} /> Mark all present
            </button>
            <button className="btn-secondary small" onClick={() => markAll(STATUS.ABSENT)}>
              Mark all absent
            </button>
          </div>
        </div>

        <div className="status-guide">
          <span><i className="dot P" /> P · Present</span>
          <span><i className="dot A" /> A · Absent</span>
          <span><i className="dot PL" /> PL · Internship placed</span>
          <span><i className="dot E" /> E · Official engagement</span>
        </div>

        <AttendanceTable
          students={classStudents}
          records={visibleMarks}
          onMark={updateMark}
        />

        {saved && (
          <div className="success-message">
            Attendance saved. Existing entries for the same student,
            subject and date were updated.
          </div>
        )}
      </section>
    </div>
  );
}
