// src/components/Pages/AdminDashboard.tsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../Utils/Sidebar";
import styles from "./Styles/Dashboard.module.css";

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      if (mobile) {
        setSidebarCollapsed(true);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => {
    setSidebarCollapsed((prev) => !prev);
  };

  const handleViewStudents = () => {
    navigate("/admin/students"); // change if your route is different
  };

  const handleGenerateCertificate = () => {
    navigate("/admin/generate-certificate"); // your Generate/Upload Certificate page
  };
  const handleBatchDetails= () => {
    navigate("/admin/batch-config"); // your Generate/Upload Certificate page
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
          <div className={styles.pageTitle}>
            <i className="bi bi-speedometer2 me-2" />
            Admin Dashboard
          </div>
          <div className={styles.userProfile}>
            <div className={styles.profileCircle}>
              <i className="bi bi-person-badge-fill" />
            </div>
          </div>
        </div>

        {/* Body */}
        <div className={styles.contentBody}>
          <div className={styles.innerContainer}>
            <h3 className={styles.cardTitle}>Quick Actions</h3>

            <div className="d-flex flex-wrap justify-content-center gap-4 mt-4">
              {/* View Students */}
              <button
                type="button"
                className="btn btn-primary d-flex flex-column align-items-center justify-content-center admin-big-btn"
                onClick={handleViewStudents}
              >
                <i className="bi bi-people-fill admin-big-icon mb-2" />
                <span>View Students</span>
              </button>

              {/* Generate Certificate */}
              <button
                type="button"
                className="btn btn-outline-primary d-flex flex-column align-items-center justify-content-center admin-big-btn"
                onClick={handleGenerateCertificate}
              >
                <i className="bi bi-award-fill admin-big-icon mb-2" />
                <span>Generate Certificate</span>
              </button>
              <button
                type="button"
                className="btn btn-outline-primary d-flex flex-column align-items-center justify-content-center admin-big-btn"
                onClick={handleGenerateCertificate}
              >
                <i className="bi bi-award-fill admin-big-icon mb-2" />
                <span>Enter New Batch</span>
              </button>
              <button
                type="button"
                className="btn btn-outline-primary d-flex flex-column align-items-center justify-content-center admin-big-btn"
                onClick={handleBatchDetails}
              >
                <i className="bi bi-award-fill admin-big-icon mb-2" />
                <span>Edit Batch Details</span>
              </button>
              <button
                type="button"
                className="btn btn-outline-primary d-flex flex-column align-items-center justify-content-center admin-big-btn"
                onClick={handleGenerateCertificate}
              >
                <i className="bi bi-award-fill admin-big-icon mb-2" />
                <span>Approve/Reject Valp Certificate</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
