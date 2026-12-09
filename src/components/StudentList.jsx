import React from "react";

const getInitials = (name) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

export default function StudentList({ students, onEdit, onDelete }) {
  if (students.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🎓</div>
        <h3>No students found</h3>
        <p>
          Register a new student using the form on the left, or clear your search filters.
        </p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="student-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Roll No</th>
            <th>Program</th>
            <th>Contact</th>
            <th className="text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>
                <div className="student-identity">
                  <div className="avatar">{getInitials(student.fullName)}</div>
                  <div>
                    <div className="student-name">{student.fullName}</div>
                    <div className="student-email">{student.email}</div>
                  </div>
                </div>
              </td>
              <td>
                <span className="roll-badge">{student.rollNo}</span>
              </td>
              <td>
                <span className="course-badge">{student.course}</span>
              </td>
              <td className="phone-cell">{student.phone}</td>
              <td>
                <div className="action-buttons">
                  <button
                    type="button"
                    className="btn btn-edit"
                    onClick={() => onEdit(student)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn-delete"
                    onClick={() => onDelete(student.id)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}