import React, { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import SearchBar from "./components/SearchBar";
import StudentList from "./components/StudentList";
import "./App.css";

export default function App() {
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("students_data");
    return saved ? JSON.parse(saved) : [];
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [courseFilter, setCourseFilter] = useState("All");
  const [editingStudent, setEditingStudent] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    localStorage.setItem("students_data", JSON.stringify(students));
  }, [students]);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSaveStudent = (studentData) => {
    if (editingStudent) {
      setStudents((prev) =>
        prev.map((item) =>
          item.id === editingStudent.id ? { ...studentData, id: item.id } : item
        )
      );
      setEditingStudent(null);
      showToast("Student record updated successfully.");
    } else {
      setStudents((prev) => [
        { ...studentData, id: Date.now() },
        ...prev,
      ]);
      showToast("New student registered successfully.");
    }
  };

  const handleDeleteStudent = (id) => {
    setStudents((prev) => prev.filter((student) => student.id !== id));
    if (editingStudent?.id === id) {
      setEditingStudent(null);
    }
    showToast("Student record removed.", "danger");
  };

  const uniqueCourses = ["All", ...new Set(students.map((s) => s.course))];

  const filteredStudents = students.filter((student) => {
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      student.fullName.toLowerCase().includes(query) ||
      student.rollNo.toLowerCase().includes(query) ||
      student.email.toLowerCase().includes(query) ||
      student.course.toLowerCase().includes(query);

    const matchesCourse =
      courseFilter === "All" || student.course === courseFilter;

    return matchesSearch && matchesCourse;
  });

  return (
    <div className="app-shell">
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          <span>{toast.message}</span>
        </div>
      )}

      <nav className="top-navbar">
        <div className="navbar-inner">
          <div className="brand">
            <div className="brand-logo">SR</div>
            <div>
              <span className="brand-title">EduManage Pro</span>
              <span className="brand-subtitle">Student Portal</span>
            </div>
          </div>
          <span className="nav-badge">Academic Year 2026</span>
        </div>
      </nav>

      <div className="app-container">
        <header className="page-header">
          <div>
            <h1>Student Registration & Management</h1>
            <p>
              Centralized academic directory for enrolling, searching, and managing student records.
            </p>
          </div>
        </header>

        <section className="stats-grid">
          <div className="stat-card">
            <span className="stat-label">Total Enrolled</span>
            <strong className="stat-value">{students.length}</strong>
            <span className="stat-meta">Registered students</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Active Programs</span>
            <strong className="stat-value">
              {new Set(students.map((s) => s.course)).size}
            </strong>
            <span className="stat-meta">Departments represented</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Showing Results</span>
            <strong className="stat-value">{filteredStudents.length}</strong>
            <span className="stat-meta">Matching current filter</span>
          </div>
        </section>

        <main className="main-grid">
          <section className="card form-card">
            <StudentForm
              onSave={handleSaveStudent}
              editingStudent={editingStudent}
              onCancelEdit={() => setEditingStudent(null)}
              existingStudents={students}
            />
          </section>

          <section className="card directory-card">
            <div className="directory-header">
              <div>
                <h2>Student Directory</h2>
                <p className="directory-sub">
                  Manage active enrollments, edit profiles, or filter by program
                </p>
              </div>
              <div className="filter-controls">
                <SearchBar value={searchQuery} onChange={setSearchQuery} />
                <select
                  className="course-filter"
                  value={courseFilter}
                  onChange={(e) => setCourseFilter(e.target.value)}
                  aria-label="Filter by course"
                >
                  {uniqueCourses.map((course) => (
                    <option key={course} value={course}>
                      {course === "All" ? "All Courses" : course}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <StudentList
              students={filteredStudents}
              onEdit={setEditingStudent}
              onDelete={handleDeleteStudent}
            />
          </section>
        </main>
      </div>
    </div>
  );
}