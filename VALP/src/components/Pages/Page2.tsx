import React, { useState, useEffect } from "react";
import Sidebar from "../Utils/Sidebar";
import { useNavigate } from "react-router-dom";
import styles from "./Styles/Dashboard.module.css"; // reuse same CSS
import CreateCertificate from "../Resource/CreateCertificate";

export default function Page2() {
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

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

  return (
    <>
      <div className={styles.page12Container}>
        {/* Sidebar */}
        <Sidebar
          sidebarCollapsed={sidebarCollapsed}
          toggleSidebar={toggleSidebar}
          activeSection="dashboard" // or use "settings" if you want highlight there
        />

        {/* Main Content */}
        <div
          className={`${styles.mainContent} ${
            sidebarCollapsed ? styles.sidebarCollapsed : ""
          }`}
        >
          {/* Header */}
          <div className={styles.contentHeader}>
            <div className={styles.pageTitle}>Upload Certificate</div>
            <div className={styles.userProfile}>
              <div className={styles.profileCircle}>
                <span className={styles.profileInitial}>◉</span>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className={styles.contentBody}>
            <div className={styles.innerContainer}>
              <CreateCertificate />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
