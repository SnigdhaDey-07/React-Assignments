
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  Users,
  UserCheck,
  UserX,
  BriefcaseBusiness,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react";

import { selectAllStudents } from "../slices/students";
import { selectAttendanceStats, selectAttendanceRecords } from "../slices/attendance";
import AttendanceChart from "../components/AttendanceChart";
import StatCard from "../components/StatCard";

export default function Dashboard() {
  const students = useSelector(selectAllStudents);
  const stats = useSelector(selectAttendanceStats);
  const records = useSelector(selectAttendanceRecords);

  const attendanceRate = stats.total
    ? Math.round(((stats.present + stats.engagement) / stats.total) * 100)
    : 0;

  return (
    <div className="page-stack">
      <section className="welcome-banner">
        <div className="welcome-copy">
          <span className="eyebrow">YOUR CAMPUS AT A GLANCE</span>
          <h1>Make every day <em>count.</em></h1>
          <p>
            Track attendance, support students, and stay ahead of
            the academic year.
          </p>
          <Link to="/attendance" className="btn-white">
            Take attendance <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="banner-illustration">
          <div className="banner-orbit" />
          <div className="banner-floating-card">
            <CalendarDays size={24} />
            <b>Today's attendance</b>
            <strong>{attendanceRate}%</strong>
            <small>Class participation</small>
          </div>
          <span className="banner-sparkle">✦</span>
        </div>
      </section>

      <div className="section-heading">
        <div>
          <h2>Overview</h2>
          <p>Here's a snapshot of your institution.</p>
        </div>
        <span className="date-chip">
          <CalendarDays size={15} />
          {new Date().toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </span>
      </div>

      <div className="stats-grid">
        <StatCard label="Total students" value={students.length} note="Registered" icon={Users} tone="purple" />
        <StatCard label="Present" value={stats.present} note="Marked present" icon={UserCheck} tone="green" />
        <StatCard label="Absent" value={stats.absent} note="Marked absent" icon={UserX} tone="pink" />
        <StatCard label="Internship placed" value={stats.placed} note="Placement status" icon={BriefcaseBusiness} tone="orange" />
      </div>

      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-heading">
            <div>
              <h3>Attendance breakdown</h3>
              <p>Distribution of recorded attendance statuses.</p>
            </div>
            <Link to="/reports" className="text-link">View reports ↗</Link>
          </div>
          <AttendanceChart stats={stats} />
        </section>

        <section className="panel">
          <div className="panel-heading">
            <div>
              <h3>Quick actions</h3>
              <p>Jump into your daily workflow.</p>
            </div>
          </div>

          <div className="quick-links">
            <Link to="/students">
              <span className="quick-icon violet"><Users /></span>
              <div><b>Manage students</b><small>Add, edit or find student records</small></div>
              <ArrowUpRight />
            </Link>
            <Link to="/attendance">
              <span className="quick-icon mint"><UserCheck /></span>
              <div><b>Mark attendance</b><small>Record class attendance</small></div>
              <ArrowUpRight />
            </Link>
            <Link to="/reports">
              <span className="quick-icon peach"><CalendarDays /></span>
              <div><b>Generate reports</b><small>Explore attendance performance</small></div>
              <ArrowUpRight />
            </Link>
          </div>
        </section>
      </div>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <h3>Recent attendance activity</h3>
            <p>Latest saved attendance records.</p>
          </div>
          <Link to="/attendance" className="text-link">Manage attendance ↗</Link>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>STUDENT ID</th><th>SUBJECT</th><th>DATE</th><th>STATUS</th></tr>
            </thead>
            <tbody>
              {records.slice(-5).reverse().map((record) => (
                <tr key={record.id}>
                  <td>{record.studentId}</td>
                  <td>{record.subjectId}</td>
                  <td>{record.date}</td>
                  <td>
                    <span className={`pill-status ${record.status}`}>
                      {{ P: "Present", A: "Absent", PL: "Internship placed", E: "Official engagement" }[record.status]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {records.length === 0 && <div className="empty-state">No attendance records yet.</div>}
        </div>
      </section>
    </div>
  );
}
