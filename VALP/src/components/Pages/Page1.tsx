import React, { useState, useEffect } from "react";
import Sidebar from "../Utils/Sidebar";
import { useNavigate } from "react-router-dom";
import styles from "./Styles/Dashboard.module.css";

export default function Page1() {
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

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
    navigate("/page2");
  };
  return (
    <div className={styles.page12Container}>
      {/* ✅ Updated Sidebar with correct props */}
      <Sidebar
        sidebarCollapsed={sidebarCollapsed}
        toggleSidebar={toggleSidebar}
        activeSection="dashboard" // 🔹 This page represents Dashboard
      />

      {/* ✅ Main Content */}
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
          {/* You can add your Dashboard widgets/content here */}
          <button
            className={styles.uploadBtn}
            onClick={handleUploadClick}
          >
            Upload
          </button>
        </div>
      </div>
    </div>
  );
}
