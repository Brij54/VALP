import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../Pages/Styles/CreateCertificate.module.css";

export type resourceMetaData = {
  resource: string;
  fieldValues: any[];
};

const getCookie = (name: string): string | null => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(";").shift() || null;
  return null;
};

const CreateCertificate = () => {
  const [dataToSave, setDataToSave] = useState<Record<string, any>>({});
  const [showToast, setShowToast] = useState<boolean>(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const apiUrl = "http://localhost:8082/api/certificate";
  const navigate = useNavigate();

  // Default approve_status for Student screen
  useEffect(() => {
    setDataToSave((prev) => {
      if (!prev || !prev.approve_status) {
        return { ...prev, approve_status: "PENDING" };
      }
      return prev;
    });
  }, []);

  const handleCreate = async () => {
    const formData = new FormData();
    const jsonString = JSON.stringify(dataToSave);
    const base64Encoded = btoa(jsonString);
    formData.append("resource", base64Encoded);

    if (selectedFile) {
      formData.append("file", selectedFile);
    }

    const accessToken = getCookie("access_token");
    if (!accessToken) {
      console.error("Access token not found");
      return;
    }

    // These can be adapted if you later wire actual student identity
    formData.append("appId", "hostel_management_system");
    formData.append("dmsRole", "student");
    formData.append("user_id", getCookie("user_id") || "student@rasp.com");
    formData.append("tags", "t1,t2, attend");

    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: { Authorization: `Bearer ${accessToken}` },
        body: formData,
        credentials: "include",
      });

      if (response.ok) {
        const submittedData = dataToSave; // capture current data

        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
        setDataToSave({ approve_status: "PENDING" });
        setSelectedFile(null);

        // 🔹 Navigate back to dashboard and pass submitted data
        navigate("/page1", {
          state: {
            certificate: submittedData,
          },
        });
      } else {
        console.error("Upload failed:", await response.text());
      }
    } catch (error) {
      console.error("Error during upload:", error);
    }
  };

  return (
    <>
      <div className={styles.formCard}>
        <h3 className={styles.sectionTitle}>Certificate Details</h3>

        <div className={styles.formGrid}>
          {/* Roll Number - text field */}
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>
              <span className={styles.required}>*</span> Roll Number
            </label>
            <input
              className={styles.formControl}
              placeholder="Enter roll number"
              name="roll_no"
              value={dataToSave["roll_no"] || ""}
              onChange={(e) =>
                setDataToSave({
                  ...dataToSave,
                  [e.target.name]: e.target.value,
                })
              }
            />
          </div>

          {/* Batch */}
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Batch</label>
            <input
              className={styles.formControl}
              placeholder="Enter batch"
              name="batch"
              value={dataToSave["batch"] || ""}
              onChange={(e) =>
                setDataToSave({
                  ...dataToSave,
                  [e.target.name]: e.target.value,
                })
              }
            />
          </div>

          {/* Course Name */}
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Course Name</label>
            <input
              className={styles.formControl}
              placeholder="Enter course name"
              name="course_name"
              value={dataToSave["course_name"] || ""}
              onChange={(e) =>
                setDataToSave({
                  ...dataToSave,
                  [e.target.name]: e.target.value,
                })
              }
            />
          </div>

          {/* Course Duration */}
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Course Duration</label>
            <input
              className={styles.formControl}
              placeholder="Enter duration"
              name="course_duration"
              value={dataToSave["course_duration"] || ""}
              onChange={(e) =>
                setDataToSave({
                  ...dataToSave,
                  [e.target.name]: e.target.value,
                })
              }
            />
          </div>

          {/* Platform */}
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Platform</label>
            <input
              className={styles.formControl}
              placeholder="Enter platform"
              name="platform"
              value={dataToSave["platform"] || ""}
              onChange={(e) =>
                setDataToSave({
                  ...dataToSave,
                  [e.target.name]: e.target.value,
                })
              }
            />
          </div>

          {/* Completion Date */}
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Course Completion Date</label>
            <input
              className={styles.formControl}
              placeholder="YYYY-MM-DD"
              name="course_completion_date"
              value={dataToSave["course_completion_date"] || ""}
              onChange={(e) =>
                setDataToSave({
                  ...dataToSave,
                  [e.target.name]: e.target.value,
                })
              }
            />
          </div>

          {/* File Upload */}
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Upload Certificate</label>
            <input
              className={styles.formControl}
              type="file"
              onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
            />
          </div>

          {/* Approve Status (read-only for Student) */}
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Approve Status</label>
            <input
              className={styles.formControl}
              value={dataToSave["approve_status"] || "PENDING"}
              disabled
              readOnly
            />
          </div>
        </div>

        {/* Buttons */}
        <div className={styles.buttonRow}>
          <button
            className={styles.secondaryBtn}
            onClick={(e) => {
              e.preventDefault();
              // optional: persist draft locally if needed
            }}
          >
            Save
          </button>
          <button className={styles.primaryBtn} onClick={handleCreate}>
            Submit
          </button>
        </div>

        {/* Toast Message */}
        {showToast && (
          <div className={styles.toastContainer}>
            <div className={styles.toastMessage}>✅ Created successfully!</div>
          </div>
        )}
      </div>
    </>
  );
};

export default CreateCertificate;
