
import { STATUS } from "../slices/attendance";

const statuses = [
  { key: STATUS.PRESENT, label: "Present" },
  { key: STATUS.ABSENT, label: "Absent" },
  { key: STATUS.PLACED, label: "Internship placed" },
  { key: STATUS.ENGAGEMENT, label: "Official engagement" },
];

export default function AttendanceTable({ students, records, onMark }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>STUDENT</th>
            <th>STUDENT ID</th>
            <th>DEPARTMENT</th>
            <th>ATTENDANCE STATUS</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>
                <div className="student-cell">
                  <div className="student-avatar">
                    {student.name.split(" ").map((word) => word[0]).slice(0, 2).join("")}
                  </div>
                  <div>
                    <strong>{student.name}</strong>
                    <small>{student.email}</small>
                  </div>
                </div>
              </td>

              <td>{student.id}</td>
              <td>{student.department}</td>

              <td>
                <div className="status-options">
                  {statuses.map((status) => (
                    <button
                      key={status.key}
                      type="button"
                      title={status.label}
                      aria-label={`${status.label} for ${student.name}`}
                      className={`status-choice ${records[student.id] === status.key ? `selected ${status.key}` : ""}`}
                      onClick={() => onMark(student.id, status.key)}
                    >
                      {status.key}
                    </button>
                  ))}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {students.length === 0 && (
        <div className="empty-state">No students found for this selection.</div>
      )}
    </div>
  );
}
