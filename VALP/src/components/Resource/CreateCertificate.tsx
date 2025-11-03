import React, { useState, useEffect, useRef } from "react";
import apiConfig from "../../config/apiConfig";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchForeignResource } from "../../apis/resources";
import { fetchEnum } from "../../apis/enum";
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
  const [resMetaData, setResMetaData] = useState<resourceMetaData[]>([]);
  const [fields, setFields] = useState<any[]>([]);
  const [dataToSave, setDataToSave] = useState<any>({});
  const [showToast, setShowToast] = useState<boolean>(false);
  const [foreignKeyData, setForeignKeyData] = useState<Record<string, any[]>>(
    {}
  );
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [searchQueries, setSearchQueries] = useState<Record<string, string>>(
    {}
  );
  const [enums, setEnums] = useState<Record<string, any[]>>({});

  const regex = /^(g_|archived|extra_data)/;
  const apiUrl = "http://localhost:8082/api/certificate";
  const metadataUrl = apiConfig.getResourceMetaDataUrl("Certificate");

  const fetchedResources = useRef(new Set<string>());
  const fetchedEnum = useRef(new Set<string>());
  const queryClient = useQueryClient();

  const fetchForeignData = async (
    foreignResource: string,
    fieldName: string,
    foreignField: string
  ) => {
    try {
      const data = await fetchForeignResource(foreignResource);
      setForeignKeyData((prev) => ({
        ...prev,
        [foreignResource]: data,
      }));
    } catch (err) {
      console.error(`Error fetching foreign data for ${fieldName}:`, err);
    }
  };

  const fetchEnumData = async (enumName: string) => {
    try {
      const data = await fetchEnum(enumName);
      setEnums((prev) => ({
        ...prev,
        [enumName]: data,
      }));
    } catch (err) {
      console.error(`Error fetching enum data for ${enumName}:`, err);
    }
  };

  const { data: metaData } = useQuery({
    queryKey: ["resMetaData"],
    queryFn: async () => {
      const res = await fetch(metadataUrl, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok)
        throw new Error(`Failed to fetch metadata: ${res.statusText}`);

      const data = await res.json();
      setResMetaData(data);
      setFields(data[0].fieldValues);

      const foreignFields = data[0].fieldValues.filter(
        (field: any) => field.foreign
      );
      for (const field of foreignFields) {
        if (!fetchedResources.current.has(field.foreign)) {
          fetchedResources.current.add(field.foreign);
          queryClient.prefetchQuery({
            queryKey: ["foreignData", field.foreign],
            queryFn: () => fetchForeignResource(field.foreign),
          });
          await fetchForeignData(
            field.foreign,
            field.name,
            field.foreign_field
          );
        }
      }

      const enumFields = data[0].fieldValues.filter(
        (field: any) => field.isEnum === true
      );
      for (const field of enumFields) {
        if (!fetchedEnum.current.has(field.possible_value)) {
          fetchedEnum.current.add(field.possible_value);
          queryClient.prefetchQuery({
            queryKey: ["enum", field.possible_value],
            queryFn: () => fetchEnum(field.possible_value),
          });
          await fetchEnumData(field.possible_value);
        }
      }

      return data;
    },
  });

  const handleCreate = async () => {
    const formData = new FormData();
    const jsonString = JSON.stringify(dataToSave);
    const base64Encoded = btoa(jsonString);
    formData.append("resource", base64Encoded);

    if (selectedFile !== null) {
      formData.append("file", selectedFile);
    }

    const accessToken = getCookie("access_token");
    if (!accessToken) {
      throw new Error("Access token not found");
    }

    formData.append("appId", "hostel_management_system");
    formData.append("dmsRole", "admin");
    formData.append("user_id", "admin@rasp.com");
    formData.append("tags", "t1,t2, attend");

    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        body: formData,
        credentials: "include",
      });

      if (response.ok) {
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
        setDataToSave({});
        setSelectedFile(null);
      } else {
        console.error("Upload failed:", await response.text());
      }
    } catch (error) {
      console.error("Error during upload:", error);
    }
  };

  const handleSearchChange = (fieldName: string, value: string) => {
    setSearchQueries((prev) => ({ ...prev, [fieldName]: value }));
  };

  return (
    <>
    
      <div className={styles.formCard}>
        <h3 className={styles.sectionTitle}>Certificate Details</h3>

        <div className={styles.formGrid}>
          {/* Roll Number */}
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>
              <span className={styles.required}>*</span> Roll Number
            </label>
            {(() => {
              const options = foreignKeyData["Student"] || [];
              const filteredOptions = options.filter((option) =>
                option["roll_no"]
                  ?.toLowerCase()
                  .includes((searchQueries["roll_no"] || "").toLowerCase())
              );
              return (
                <div className="dropdown">
                  <button
                    className="btn btn-outline-secondary dropdown-toggle w-100"
                    type="button"
                    data-bs-toggle="dropdown"
                  >
                    {dataToSave["roll_no"]
                      ? options.find(
                          (item) => item["roll_no"] === dataToSave["roll_no"]
                        )?.["roll_no"] || "Select"
                      : `Select roll_no`}
                  </button>
                  <div className="dropdown-menu p-2 w-100">
                    <input
                      type="text"
                      className="form-control mb-2"
                      placeholder="Search roll_no"
                      value={searchQueries["roll_no"] || ""}
                      onChange={(e) =>
                        handleSearchChange("roll_no", e.target.value)
                      }
                    />
                    {filteredOptions.length > 0 ? (
                      filteredOptions.map((option, i) => (
                        <button
                          key={i}
                          className="dropdown-item"
                          type="button"
                          onClick={() =>
                            setDataToSave({
                              ...dataToSave,
                              roll_no: option["roll_no"],
                            })
                          }
                        >
                          {option["roll_no"]}
                        </button>
                      ))
                    ) : (
                      <span className="dropdown-item text-muted">
                        No options available
                      </span>
                    )}
                  </div>
                </div>
              );
            })()}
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

          {/* Approve Status */}
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Approve Status</label>
            <select
              name="approve_status"
              className={styles.formControl}
              value={dataToSave["approve_status"] || ""}
              onChange={(e) =>
                setDataToSave({
                  ...dataToSave,
                  [e.target.name]: e.target.value,
                })
              }
            >
              <option value="">Select status</option>
              {Object.keys(enums).length !== 0 &&
                enums["Approved_status"] !== undefined &&
                enums["Approved_status"].map(
                  (enumValue: any, index: number) => (
                    <option key={index} value={enumValue}>
                      {enumValue}
                    </option>
                  )
                )}
            </select>
          </div>
        </div>

        {/* Buttons */}
        <div className={styles.buttonRow}>
          <button className={styles.secondaryBtn}>Save</button>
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
