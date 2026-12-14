
import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { fetchStudents } from "./slices/students";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Loader from "./components/Loader";

import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Attendance from "./pages/Attendance";
import Reports from "./pages/Reports";
import Subjects from "./pages/Subjects";

const titles = {
  "/": "Good morning",
  "/students": "Student directory",
  "/attendance": "Attendance register",
  "/reports": "Reports & analytics",
  "/subjects": "Subject management",
};

export default function App() {
  const dispatch = useDispatch();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const studentStatus = useSelector((state) => state.students.status);

  useEffect(() => {
    if (studentStatus === "idle") {
      dispatch(fetchStudents());
    }
  }, [dispatch, studentStatus]);

  if (studentStatus === "loading") {
    return <Loader label="Preparing your Attendix workspace..." />;
  }

  return (
    <div className="app-layout">
      <Sidebar
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
      />

      <div className="main-area">
        <Navbar
          title={titles[location.pathname] || "Attendix workspace"}
          onMenu={() => setMenuOpen(true)}
        />

        <main className="content-area">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/students" element={<Students />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/subjects" element={<Subjects />} />
            <Route path="*" element={<Dashboard />} />
          </Routes>
        </main>

        <footer className="app-footer">
          © {new Date().getFullYear()} Attendix · Academic management made clearer.
        </footer>
      </div>
    </div>
  );
}
