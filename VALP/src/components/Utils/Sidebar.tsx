import React from 'react';
import styles from '../Pages/Styles/VacatedList.module.css';
import { useNavigate } from 'react-router-dom';

type SidebarProps = {
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  activeSection: 
  | 'dashboard' 
  | 'settings';
};

export default function Sidebar({
  sidebarCollapsed,
  toggleSidebar,
  activeSection
}: SidebarProps) {
  const navigate = useNavigate();

  return (
    <>
      {/* Sidebar Toggle Button */}
      <button 
        className={`${styles.menuToggleBtn} ${sidebarCollapsed ? styles.sidebarCollapsed : ''}`}
        onClick={toggleSidebar}
        aria-label="Toggle sidebar"
      >
        <div className={styles.hamburgerIcon}>
          <span className={`${styles.hamburgerLine} ${sidebarCollapsed ? styles.collapsed : ''}`}></span>
          <span className={`${styles.hamburgerLine} ${sidebarCollapsed ? styles.collapsed : ''}`}></span>
          <span className={`${styles.hamburgerLine} ${sidebarCollapsed ? styles.collapsed : ''}`}></span>
        </div>
      </button>

      {/* Sidebar Container */}
      <div className={`${styles.sidebar} ${sidebarCollapsed ? styles.collapsed : ''}`}>
        {/* Logo Section */}
        <div className={styles.logoSection}>
          <div className={styles.logoCircle}></div>
          <div className={styles.instituteName}>
            International Institute of<br />
            Information Technology<br />
            Bangalore
          </div>
        </div>

        {/* Navigation Menu */}
        <div className={styles.navMenu}>
          {/* Dashboard */}
          <button 
            className={`${styles.navItem}`} 
            onClick={() => navigate('/Page1')}
          >
            <span className={styles.navIcon}>🏠</span>
            <span className={`${activeSection === 'dashboard' ? styles.active : ''}`}>Dashboard</span>
          </button>

          {/* Settings */}
          <button 
            className={`${styles.navItem}`} 
            onClick={() => navigate('/settings')}
          >
            <span className={styles.navIcon}>⚙️</span>
            <span className={`${activeSection === 'settings' ? styles.active : ''}`}>Settings</span>
          </button>
        </div>
      </div>
    </>
  );
}
