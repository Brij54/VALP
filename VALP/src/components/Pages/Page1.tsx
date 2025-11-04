import React, { useState, useEffect } from "react";
import Sidebar from "../Utils/Sidebar";
import { useNavigate, useLocation } from "react-router-dom";
import styles from "./Styles/Dashboard.module.css";
type CertificateData = {
  roll_no?: string;
  batch?: string;
  course_name?: string;
  course_duration?: string;
  platform?: string;
  course_completion_date?: string;
  approve_status?: string;
  [key: string]: any;
};

export default function Page1() {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const certificate: CertificateData | undefined = (
    location.state as { certificate?: CertificateData } | null
  )?.certificate;

  // ✅ Handle responsive collapse
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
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

  const handleUploadClick = () => {
    navigate("/page2"); // CreateCertificate page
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
        <div className={styles.contentHeader}>
          <div className={styles.pageTitle}>Dashboard</div>
          <div className={styles.userProfile}>
            <div className={styles.profileCircle}>
              <span className={styles.profileInitial}>◉</span>
            </div>
          </div>
        </div>

        <div className={styles.contentBody}>
          {/* Upload button */}
          <button className={styles.uploadBtn} onClick={handleUploadClick}>
            Upload
          </button>

          {/* 🔹 Recently submitted certificate details */}
          {certificate && (
            <div className={styles.certificateCard}>
              <h3 className={styles.cardTitle}>Last Submitted Certificate</h3>
              <div className={styles.cardRow}>
                <strong>Roll No:</strong> <span>{certificate.roll_no}</span>
              </div>
              <div className={styles.cardRow}>
                <strong>Batch:</strong> <span>{certificate.batch}</span>
              </div>
              <div className={styles.cardRow}>
                <strong>Course Name:</strong>{" "}
                <span>{certificate.course_name}</span>
              </div>
              <div className={styles.cardRow}>
                <strong>Course Duration:</strong>{" "}
                <span>{certificate.course_duration}</span>
              </div>
              <div className={styles.cardRow}>
                <strong>Platform:</strong> <span>{certificate.platform}</span>
              </div>
              <div className={styles.cardRow}>
                <strong>Completion Date:</strong>{" "}
                <span>{certificate.course_completion_date}</span>
              </div>
              <div className={styles.cardRow}>
                <strong>Approval Status:</strong>{" "}
                <span>{certificate.approve_status}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
