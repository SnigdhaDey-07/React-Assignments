
import { useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  selectAllStudents,
} from "../slices/students";
import {
  selectAttendanceRecords,
  setThreshold,
} from "../slices/attendance";
import { selectSubjects } from "../slices/subjects";
import { setFilter } from "../slices/filters";
import { Download, FileBarChart, AlertTriangle } from "lucide-react";
import { exportCSV } from "../utils/exportCSV";

export default function Reports() {
  const dispatch = useDispatch();

  const rawStudents = useSelector(selectAllStudents);
  const rawRecords = useSelector(selectAttendanceRecords);
  const rawSubjects = useSelector(selectSubjects);
  const students = useMemo(() => rawStudents || [], [rawStudents]);
  const records = useMemo(() => rawRecords || [], [rawRecords]);
  const subjects = useMemo(() => rawSubjects || [], [rawSubjects]);
  const filters = useSelector((state) => state.filters);
  const threshold = useSelector((state) => state.attendance.threshold ?? 75);

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const studentMatch =
        !filters.reportStudent ||
        record.studentId === filters.reportStudent;

      const subjectMatch =
        !filters.reportSubject ||
        record.subjectId === filters.reportSubject;

      const fromMatch =
        !filters.fromDate || record.date >= filters.fromDate;

      const toMatch =
        !filters.toDate || record.date <= filters.toDate;

      return studentMatch && subjectMatch && fromMatch && toMatch;
    });
  }, [records, filters]);

  const reportRows = useMemo(() => {
    return filteredRecords.map((record) => {
      const student = students.find(
        (item) => String(item.id) === String(record.studentId)
      );

      const subject = subjects.find(
        (item) => String(item.id) === String(record.subjectId)
      );

      return {
        studentId: record.studentId,
        studentName: student?.name || "Unknown Student",
        department: student?.department || "-",
        semester: student?.semester || "-",
        subject: subject?.name || "Unknown Subject",
        date: record.date,
        status: record.status,
      };
    });
  }, [filteredRecords, students, subjects]);

  const summary = useMemo(() => {
    const present = filteredRecords.filter(
      (record) => record.status === "P"
    ).length;

    const absent = filteredRecords.filter(
      (record) => record.status === "A"
    ).length;

    const engagement = filteredRecords.filter(
      (record) => record.status === "E"
    ).length;

    const internship = filteredRecords.filter(
      (record) => record.status === "PL"
    ).length;

    return {
      total: filteredRecords.length,
      present,
      absent,
      engagement,
      internship,
    };
  }, [filteredRecords]);

  const studentReports = useMemo(() => {
    return students.map((student) => {
      const studentRecords = filteredRecords.filter(
        (record) =>
          String(record.studentId) === String(student.id)
      );

      const eligible = studentRecords.filter(
        (record) => record.status !== "PL"
      );

      const attended = eligible.filter(
        (record) => record.status === "P" || record.status === "E"
      ).length;

      const percentage = eligible.length
        ? (attended / eligible.length) * 100
        : 0;

      return {
        ...student,
        total: eligible.length,
        attended,
        percentage,
      };
    }).filter((student) => student.total > 0);
  }, [students, filteredRecords]);

  const handleExport = () => {
    if (reportRows.length === 0) {
      alert("No report data available to export.");
      return;
    }

    exportCSV(reportRows);
  };

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <span className="eyebrow">ANALYTICS & INSIGHTS</span>
          <h1>Attendance Reports</h1>
          <p>Track attendance performance and identify shortages.</p>
        </div>

        <button className="primary-btn" onClick={handleExport}>
          <Download size={17} />
          Export CSV
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span>Total Records</span>
          <h2>{summary.total}</h2>
          <FileBarChart size={22} />
        </div>

        <div className="stat-card">
          <span>Present</span>
          <h2>{summary.present}</h2>
          <span className="status-pill present">P</span>
        </div>

        <div className="stat-card">
          <span>Absent</span>
          <h2>{summary.absent}</h2>
          <span className="status-pill absent">A</span>
        </div>

        <div className="stat-card">
          <span>Official Engagement</span>
          <h2>{summary.engagement}</h2>
          <span className="status-pill engagement">E</span>
        </div>

        <div className="stat-card">
          <span>Internship Placed</span>
          <h2>{summary.internship}</h2>
          <span className="status-pill internship">PL</span>
        </div>
      </div>

      <section className="content-card">
        <div className="section-heading">
          <div>
            <h2>Report Filters</h2>
            <p>Choose the records you want to analyse.</p>
          </div>
        </div>

        <div className="filter-grid">
          <div className="form-group">
            <label>Student</label>
            <select
              value={filters.reportStudent || ""}
              onChange={(e) =>
                dispatch(
                  setFilter({
                    key: "reportStudent",
                    value: e.target.value,
                  })
                )
              }
            >
              <option value="">All Students</option>
              {students.map((student) => (
                <option key={student.id} value={student.id}>
                  {student.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Subject</label>
            <select
              value={filters.reportSubject || ""}
              onChange={(e) =>
                dispatch(
                  setFilter({
                    key: "reportSubject",
                    value: e.target.value,
                  })
                )
              }
            >
              <option value="">All Subjects</option>
              {subjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>From Date</label>
            <input
              type="date"
              value={filters.fromDate || ""}
              onChange={(e) =>
                dispatch(
                  setFilter({
                    key: "fromDate",
                    value: e.target.value,
                  })
                )
              }
            />
          </div>

          <div className="form-group">
            <label>To Date</label>
            <input
              type="date"
              value={filters.toDate || ""}
              onChange={(e) =>
                dispatch(
                  setFilter({
                    key: "toDate",
                    value: e.target.value,
                  })
                )
              }
            />
          </div>
        </div>
      </section>

      <section className="content-card">
        <div className="section-heading">
          <div>
            <h2>Attendance Threshold</h2>
            <p>Set the minimum attendance percentage.</p>
          </div>
          <strong>{threshold}%</strong>
        </div>

        <input
          type="range"
          min="0"
          max="100"
          value={threshold}
          onChange={(e) =>
            dispatch(setThreshold(Number(e.target.value)))
          }
          className="threshold-slider"
        />

        <div className="threshold-labels">
          <span>0%</span>
          <span>100%</span>
        </div>
      </section>

      <section className="content-card">
        <div className="section-heading">
          <div>
            <h2>Student Attendance Performance</h2>
            <p>Attendance percentage based on the selected filters.</p>
          </div>
        </div>

        {studentReports.length === 0 ? (
          <div className="empty-state">
            <FileBarChart size={35} />
            <h3>No attendance records found</h3>
            <p>Mark attendance to generate student reports.</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Department</th>
                  <th>Semester</th>
                  <th>Classes</th>
                  <th>Attended</th>
                  <th>Percentage</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {studentReports.map((student) => {
                  const isShortage = student.percentage < threshold;

                  return (
                    <tr key={student.id}>
                      <td>
                        <strong>{student.name}</strong>
                        <small>{student.id}</small>
                      </td>
                      <td>{student.department}</td>
                      <td>{student.semester}</td>
                      <td>{student.total}</td>
                      <td>{student.attended}</td>
                      <td>
                        <strong>
                          {student.percentage.toFixed(1)}%
                        </strong>
                      </td>
                      <td>
                        {isShortage ? (
                          <span className="report-status shortage">
                            <AlertTriangle size={13} />
                            Shortage
                          </span>
                        ) : (
                          <span className="report-status safe">
                            Eligible
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="content-card">
        <div className="section-heading">
          <div>
            <h2>Detailed Attendance Records</h2>
            <p>{reportRows.length} records match your filters.</p>
          </div>
        </div>

        {reportRows.length === 0 ? (
          <div className="empty-state">
            <p>No records available for the selected filters.</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Student Name</th>
                  <th>Department</th>
                  <th>Subject</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {reportRows.map((record, index) => (
                  <tr key={`${record.studentId}-${record.subject}-${record.date}-${index}`}>
                    <td>{record.studentId}</td>
                    <td>{record.studentName}</td>
                    <td>{record.department}</td>
                    <td>{record.subject}</td>
                    <td>{record.date}</td>
                    <td>
                      <span
                        className={`status-pill ${
                          record.status === "P"
                            ? "present"
                            : record.status === "A"
                            ? "absent"
                            : record.status === "E"
                            ? "engagement"
                            : "internship"
                        }`}
                      >
                        {record.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
