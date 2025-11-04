import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../Utils/Sidebar";
import styles from "./Styles/Dashboard.module.css";
import apiConfig from "../../config/apiConfig"; // if you want to use your API helper

type CourseStatus = {
  requiredCourses: number;
  completedCourses: number;
};

const getCookie = (name: string): string | null => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(";").shift() || null;
  return null;
};

const GenerateCertificatePage: React.FC = () => {
  const navigate = useNavigate();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [rollNo, setRollNo] = useState("");
  const [status, setStatus] = useState<CourseStatus | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // TODO: change this to your actual API URL for fetching course status by roll_no
  const statusApiUrl = apiConfig.getResourceUrl("student_course_status"); // placeholder
  const generateApiUrl = apiConfig.getResourceUrl("generate_certificate"); // placeholder

  const toggleSidebar = () => {
    setSidebarCollapsed((prev) => !prev);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setStatus(null);

    if (!rollNo.trim()) {
      setError("Please enter a roll number.");
      return;
    }

    try {
      setLoading(true);

      // 🔹 CALL YOUR BACKEND HERE
      // Example GET: /api/student-course-status?roll_no=...
      const token = getCookie("access_token");

      const params = new URLSearchParams();
      params.append("roll_no", rollNo.trim());

      const res = await fetch(`${statusApiUrl}?${params.toString()}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        credentials: "include",
      });

      if (!res.ok) {
        throw new Error(await res.text());
      }

      // Expected response example:
      // { requiredCourses: 6, completedCourses: 4 }
      const data = await res.json();

      setStatus({
        requiredCourses: data.requiredCourses,
        completedCourses: data.completedCourses,
      });
    } catch (err: any) {
      setError(
        err?.message || "Failed to fetch course status. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const canGenerate =
    status !== null &&
    status.requiredCourses === status.completedCourses &&
    status.requiredCourses > 0;

  const handleGenerateCertificate = async () => {
    if (!canGenerate) return;

    setError(null);
    setSuccessMsg(null);

    try {
      setLoading(true);
      const token = getCookie("access_token");

      // 🔹 CALL YOUR BACKEND HERE to actually generate certificate
      // Example POST body: { roll_no }
      const res = await fetch(generateApiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ roll_no: rollNo.trim() }),
        credentials: "include",
      });

      if (!res.ok) {
        throw new Error(await res.text());
      }

      setSuccessMsg("Certificate generated successfully.");
    } catch (err: any) {
      setError(
        err?.message || "Failed to generate certificate. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page12Container}>
      {/* Sidebar */}
      <Sidebar
        sidebarCollapsed={sidebarCollapsed}
        toggleSidebar={toggleSidebar}
        activeSection="dashboard" // or "admin" if you’ve added that option
      />

      {/* Main Content */}
      <div
        className={`${styles.mainContent} ${
          sidebarCollapsed ? styles.sidebarCollapsed : ""
        }`}
      >
        {/* Header */}
        <div className={styles.contentHeader}>
          <div className={styles.pageTitle}>Generate Certificate</div>
          <div className={styles.userProfile}>
            <div className={styles.profileCircle}>
              <span className={styles.profileInitial}>◉</span>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className={styles.contentBody}>
          <div className={styles.innerContainer}>
            {/* Roll Number Form */}
            <form className="row g-3" onSubmit={handleSubmit}>
              <div className="col-md-8">
                <label className="form-label">Roll Number</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter roll number"
                  value={rollNo}
                  onChange={(e) => setRollNo(e.target.value)}
                />
              </div>
              <div className="col-md-4 d-flex align-items-end">
                <button
                  type="submit"
                  className="btn btn-primary w-100"
                  disabled={loading}
                >
                  {loading ? "Checking..." : "Submit"}
                </button>
              </div>
            </form>

            {/* Error / Success Messages */}
            {error && (
              <div className="alert alert-danger mt-3" role="alert">
                {error}
              </div>
            )}

            {successMsg && (
              <div className="alert alert-success mt-3" role="alert">
                {successMsg}
              </div>
            )}

            {/* Course Status Display */}
            {status && (
              <div className="mt-4">
                <h5>Course Status</h5>
                <div className="row">
                  <div className="col-md-6">
                    <div className="border rounded p-3 mb-2">
                      <strong>Number of courses required:</strong>
                      <div>{status.requiredCourses}</div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="border rounded p-3 mb-2">
                      <strong>Number of courses completed:</strong>
                      <div>{status.completedCourses}</div>
                    </div>
                  </div>
                </div>

                {/* Generate Button */}
                <div className="mt-3 d-flex justify-content-end">
                  <button
                    type="button"
                    className="btn btn-success"
                    onClick={handleGenerateCertificate}
                    disabled={!canGenerate || loading}
                  >
                    {loading ? "Processing..." : "Generate Certificate"}
                  </button>
                </div>

                {/* Info if not eligible */}
                {!canGenerate && (
                  <p className="text-muted mt-2">
                    Certificate can be generated only when required courses and
                    completed courses are equal.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GenerateCertificatePage;
