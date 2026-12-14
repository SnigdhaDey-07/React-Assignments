
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BookOpen, Plus, Trash2 } from "lucide-react";

import {
  addSubject,
  deleteSubject,
  selectSubjects,
} from "../slices/subjects";

export default function Subjects() {
  const dispatch = useDispatch();
  const subjects = useSelector(selectSubjects);

  const [form, setForm] = useState({
    name: "",
    code: "",
    department: "Computer Science",
    semester: "6",
  });

  const handleSubmit = (event) => {
    event.preventDefault();

    if (subjects.some((subject) => subject.code.toLowerCase() === form.code.toLowerCase())) {
      alert("This subject code already exists.");
      return;
    }

    dispatch(
      addSubject({
        ...form,
        id: `SUB${Date.now()}`,
      })
    );

    setForm({
      name: "",
      code: "",
      department: "Computer Science",
      semester: "6",
    });
  };

  return (
    <div className="page-stack">
      <div className="page-heading-row">
        <div>
          <span className="eyebrow">ACADEMIC CURRICULUM</span>
          <h1>Subjects</h1>
          <p>Manage subjects available for attendance tracking.</p>
        </div>
      </div>

      <div className="subjects-layout">
        <section className="panel">
          <div className="panel-heading">
            <div>
              <h3>Subject directory</h3>
              <p>{subjects.length} subjects configured</p>
            </div>
          </div>

          <div className="subject-list">
            {subjects.map((subject) => (
              <div className="subject-item" key={subject.id}>
                <div className="subject-icon"><BookOpen size={19} /></div>
                <div className="subject-info">
                  <strong>{subject.name}</strong>
                  <small>
                    {subject.code} · {subject.department} · Semester {subject.semester}
                  </small>
                </div>
                <button
                  className="icon-btn danger"
                  title="Delete subject"
                  onClick={() => {
                    if (window.confirm(`Delete ${subject.name}?`)) {
                      dispatch(deleteSubject(subject.id));
                    }
                  }}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="panel">
          <div className="panel-heading">
            <div>
              <h3>Add a subject</h3>
              <p>Enter the course details below.</p>
            </div>
          </div>

          <form className="subject-form" onSubmit={handleSubmit}>
            <label>
              Subject name
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Operating Systems"
              />
            </label>

            <label>
              Subject code
              <input
                required
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value })}
                placeholder="CS603"
              />
            </label>

            <label>
              Department
              <select
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
              >
                <option>Computer Science</option>
                <option>Information Technology</option>
                <option>Electronics</option>
                <option>Mechanical</option>
              </select>
            </label>

            <label>
              Semester
              <select
                value={form.semester}
                onChange={(e) => setForm({ ...form, semester: e.target.value })}
              >
                {["1", "2", "3", "4", "5", "6", "7", "8"].map((v) => (
                  <option key={v} value={v}>Semester {v}</option>
                ))}
              </select>
            </label>

            <button className="btn-primary">
              <Plus size={16} /> Add subject
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
