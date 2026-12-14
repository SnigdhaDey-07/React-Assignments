
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  ClipboardCheck,
  ChartNoAxesCombined,
  BookOpen,
  GraduationCap,
} from "lucide-react";

const links = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/students", label: "Students", icon: Users },
  { to: "/attendance", label: "Attendance", icon: ClipboardCheck },
  { to: "/reports", label: "Reports & Analytics", icon: ChartNoAxesCombined },
  { to: "/subjects", label: "Subjects", icon: BookOpen },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <button
          className="mobile-scrim"
          onClick={onClose}
          aria-label="Close menu"
        />
      )}

      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <GraduationCap size={23} />
          </div>
          <div>
            <strong>attendix</strong>
            <small>ACADEMIC MANAGEMENT</small>
          </div>
        </div>

        <p className="sidebar-label">WORKSPACE</p>

        <nav className="sidebar-nav">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={onClose}
            >
              <Icon size={19} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <span>✦</span>
            <strong>Stay organized</strong>
            <p>Manage your academic records in one place.</p>
          </div>

          <div className="admin-profile">
            <div className="avatar">AD</div>
            <div>
              <strong>Admin Desk</strong>
              <small>Administrator</small>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
