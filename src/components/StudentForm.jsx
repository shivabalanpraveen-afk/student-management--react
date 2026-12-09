import React, { useState, useEffect } from "react";

const INITIAL_FORM = {
  fullName: "",
  rollNo: "",
  email: "",
  phone: "",
  course: "",
};

export default function StudentForm({
  onSave,
  editingStudent,
  onCancelEdit,
  existingStudents,
}) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingStudent) {
      setFormData({
        fullName: editingStudent.fullName,
        rollNo: editingStudent.rollNo,
        email: editingStudent.email,
        phone: editingStudent.phone,
        course: editingStudent.course,
      });
      setErrors({});
    } else {
      setFormData(INITIAL_FORM);
    }
  }, [editingStudent]);

  const validate = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required.";
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = "Name must be at least 3 characters.";
    }

    if (!formData.rollNo.trim()) {
      newErrors.rollNo = "Roll number is required.";
    } else {
      const duplicateRoll = existingStudents.some(
        (s) =>
          s.rollNo.toLowerCase() === formData.rollNo.trim().toLowerCase() &&
          s.id !== editingStudent?.id
      );
      if (duplicateRoll) {
        newErrors.rollNo = "Roll number already assigned to another student.";
      }
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    const phoneRegex = /^[0-9]{10}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!phoneRegex.test(formData.phone.trim())) {
      newErrors.phone = "Enter a valid 10-digit mobile number.";
    }

    if (!formData.course.trim()) {
      newErrors.course = "Please select an academic program.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSave({
      fullName: formData.fullName.trim(),
      rollNo: formData.rollNo.trim().toUpperCase(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
      course: formData.course.trim(),
    });

    setFormData(INITIAL_FORM);
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} className="student-form" noValidate>
      <div className="form-header">
        <span className={`mode-pill ${editingStudent ? "mode-edit" : "mode-new"}`}>
          {editingStudent ? "Editing Record" : "New Enrollment"}
        </span>
        <h2>{editingStudent ? "Update Student Details" : "Register Student"}</h2>
        <p>Fill in all required fields to save to the directory.</p>
      </div>

      <div className="form-group">
        <label htmlFor="fullName">Full Name</label>
        <input
          id="fullName"
          type="text"
          name="fullName"
          className={errors.fullName ? "input-error" : ""}
          placeholder="e.g. Praveen Kumar"
          value={formData.fullName}
          onChange={handleChange}
        />
        {errors.fullName && <span className="error">{errors.fullName}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="rollNo">Roll Number</label>
          <input
            id="rollNo"
            type="text"
            name="rollNo"
            className={errors.rollNo ? "input-error" : ""}
            placeholder="e.g. CS202601"
            value={formData.rollNo}
            onChange={handleChange}
          />
          {errors.rollNo && <span className="error">{errors.rollNo}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone Number</label>
          <input
            id="phone"
            type="tel"
            name="phone"
            maxLength="10"
            className={errors.phone ? "input-error" : ""}
            placeholder="10-digit number"
            value={formData.phone}
            onChange={handleChange}
          />
          {errors.phone && <span className="error">{errors.phone}</span>}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="email">Email Address</label>
        <input
          id="email"
          type="email"
          name="email"
          className={errors.email ? "input-error" : ""}
          placeholder="e.g. praveen@university.edu"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="course">Academic Course</label>
        <select
          id="course"
          name="course"
          className={errors.course ? "input-error" : ""}
          value={formData.course}
          onChange={handleChange}
        >
          <option value="">Select a program...</option>
          <option value="Computer Science">Computer Science</option>
          <option value="Information Technology">Information Technology</option>
          <option value="Data Science & AI">Data Science & AI</option>
          <option value="Electronics & Comm.">Electronics & Comm.</option>
          <option value="Mechanical Engineering">Mechanical Engineering</option>
        </select>
        {errors.course && <span className="error">{errors.course}</span>}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {editingStudent ? "Save Changes" : "Register Student"}
        </button>
        {editingStudent && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancelEdit}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}