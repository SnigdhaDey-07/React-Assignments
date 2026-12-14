
import { useState } from "react";
import { X } from "lucide-react";

const emptyForm = {
  id: "",
  name: "",
  department: "Computer Science",
  semester: "6",
  section: "A",
  email: "",
};

export default function StudentForm({ open, onClose, onSave, student }) {
  const [form, setForm] = useState(() => (student ? { ...student } : emptyForm));

  if (!open) return null;

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSave(form);
  };

  return (
    <div
      className="modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <form className="modal-card" onSubmit={handleSubmit}>
        <div className="modal-heading">
          <div>
            <span className="eyebrow">STUDENT DIRECTORY</span>
            <h2>{student ? "Edit student" : "Add new student"}</h2>
          </div>

          <button type="button" className="icon-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="form-grid">
          <label>
            Student ID
            <input
              name="id"
              value={form.id}
              onChange={handleChange}
              disabled={!!student}
              required
              placeholder="STU1009"
            />
          </label>

          <label>
            Full name
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Student name"
            />
          </label>

          <label>
            Department
            <select name="department" value={form.department} onChange={handleChange}>
              <option>Computer Science</option>
              <option>Information Technology</option>
              <option>Electronics</option>
              <option>Mechanical</option>
              <option>Business Administration</option>
            </select>
          </label>

          <label>
            Semester
            <select name="semester" value={form.semester} onChange={handleChange}>
              {["1", "2", "3", "4", "5", "6", "7", "8"].map((v) => (
                <option key={v} value={v}>Semester {v}</option>
              ))}
            </select>
          </label>

          <label>
            Section
            <select name="section" value={form.section} onChange={handleChange}>
              <option>A</option>
              <option>B</option>
              <option>C</option>
            </select>
          </label>

          <label>
            Email address
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="student@college.edu"
            />
          </label>
        </div>

        <div className="modal-actions">
          <button type="button" className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn-primary">
            {student ? "Save changes" : "Add student"}
          </button>
        </div>
      </form>
    </div>
  );
}
