import React, { useState } from "react";
import Sidebar from "../Utils/Sidebar";
import styles from "./Styles/Dashboard.module.css";

type BatchForm = {
  batchName: string;
  courseCount: number | "";
};

const BatchCourseConfigPage: React.FC = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [form, setForm] = useState<BatchForm>({
    batchName: "",
    courseCount: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const toggleSidebar = () => {
    setSidebarCollapsed((prev) => !prev);
  };

  const handleChange =
    (field: keyof BatchForm) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      if (field === "courseCount") {
        // allow empty string for controlled input, else parse to number
        setForm((prev) => ({
          ...prev,
          courseCount: value === "" ? "" : Number(value),
        }));
      } else {
        setForm((prev) => ({ ...prev, batchName: value }));
      }
    };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!form.batchName.trim()) {
      setError("Batch name is required.");
      return;
    }
    if (form.courseCount === "" || isNaN(Number(form.courseCount))) {
      setError("Please enter a valid course count.");
      return;
    }
    if (Number(form.courseCount) <= 0) {
      setError("Course count must be greater than 0.");
      return;
    }

    // 👉 Here you can call your backend API to save batch + course count.
    // For now, just show a success message:
    setSuccess(
      `Saved: Batch "${form.batchName.trim()}" with ${form.courseCount} courses.`
    );
  };

  return (
    <div className={styles.page12Container}>
      {/* Sidebar */}
      <Sidebar
        sidebarCollapsed={sidebarCollapsed}
        toggleSidebar={toggleSidebar}
        activeSection="dashboard"
      />

      {/* Main Content */}
      <div
        className={`${styles.mainContent} ${
          sidebarCollapsed ? styles.sidebarCollapsed : ""
        }`}
      >
        {/* Header */}
        <div className={styles.contentHeader}>
          <div className={styles.pageTitle}>Batch Course Configuration</div>
          <div className={styles.userProfile}>
            <div className={styles.profileCircle}>
              <span className={styles.profileInitial}>◉</span>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className={styles.contentBody}>
          <div className={styles.innerContainer}>
            <form className="row g-3" onSubmit={handleSubmit}>
              <div className="col-md-6">
                <label className="form-label">Batch Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter batch name (e.g., 2023-IMTECH)"
                  value={form.batchName}
                  onChange={handleChange("batchName")}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Number of Courses</label>
                <input
                  type="number"
                  min={1}
                  className="form-control"
                  placeholder="Enter number of courses"
                  value={form.courseCount}
                  onChange={handleChange("courseCount")}
                />
              </div>

              <div className="col-12 d-flex justify-content-end">
                <button type="submit" className="btn btn-primary">
                  Save
                </button>
              </div>
            </form>

            {error && (
              <div className="alert alert-danger mt-3" role="alert">
                {error}
              </div>
            )}

            {success && (
              <div className="alert alert-success mt-3" role="alert">
                {success}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BatchCourseConfigPage;
