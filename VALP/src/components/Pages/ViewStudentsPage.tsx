import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Papa from "papaparse";
import Sidebar from "../Utils/Sidebar";
import styles from "./Styles/Dashboard.module.css";

type Row = Record<string, any>;

const ViewStudentsPage: React.FC = () => {
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [headers, setHeaders] = useState<string[]>([]);
  const [rows, setRows] = useState<Row[]>([]);
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);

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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setError(null);
    setRows([]);
    setHeaders([]);
    setFilters({});

    if (!file) return;

    setFileName(file.name);

    Papa.parse<Row>(file, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: false,
      complete: (result) => {
        if (result.errors && result.errors.length > 0) {
          console.error(result.errors);
          setError("Error parsing CSV file. Please check the file format.");
          return;
        }

        const data = result.data || [];
        if (!data.length) {
          setError("CSV file is empty.");
          return;
        }

        const cols = Object.keys(data[0]);
        setHeaders(cols);
        setRows(data);
      },
    });
  };

  const handleFilterChange = (col: string, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [col]: value,
    }));
  };

  const filteredRows = useMemo(() => {
    if (!rows.length) return [];
    return rows.filter((row) =>
      headers.every((h) => {
        const f = (filters[h] || "").trim().toLowerCase();
        if (!f) return true;
        const cell = (row[h] ?? "").toString().toLowerCase();
        return cell.includes(f);
      })
    );
  }, [rows, headers, filters]);

  const handleExport = () => {
    if (!filteredRows.length) {
      setError("No rows to export. Please upload a file and/or adjust filters.");
      return;
    }

    setError(null);

    const csv = Papa.unparse(filteredRows, { columns: headers });
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = fileName
      ? fileName.replace(/\.csv$/i, "_filtered.csv")
      : "students_filtered.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className={styles.page12Container}>
      {/* Sidebar */}
      <Sidebar
        sidebarCollapsed={sidebarCollapsed}
        toggleSidebar={toggleSidebar}
        activeSection="dashboard" // or "admin" if you've added that
      />

      {/* Main Content */}
      <div
        className={`${styles.mainContent} ${
          sidebarCollapsed ? styles.sidebarCollapsed : ""
        }`}
      >
        {/* Header */}
        <div className={styles.contentHeader}>
          <div className={styles.pageTitle}>View Students</div>
          <div className={styles.userProfile}>
            <div className={styles.profileCircle}>
              <span className={styles.profileInitial}>◉</span>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className={styles.contentBody}>
          <div className={styles.innerContainer}>
            {/* Upload section */}
            <div className="mb-3">
              <label className="form-label fw-semibold">
                Upload Students CSV
              </label>
              <input
                type="file"
                accept=".csv"
                className="form-control"
                onChange={handleFileChange}
              />
              {fileName && (
                <small className="text-muted d-block mt-1">
                  Loaded file: {fileName}
                </small>
              )}
            </div>

            {/* Error message */}
            {error && (
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
            )}

            {/* Table + Filters */}
            {headers.length > 0 && (
              <>
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <div>
                    <strong>Rows:</strong>{" "}
                    {filteredRows.length} / {rows.length}
                  </div>
                  <button
                    type="button"
                    className="btn btn-success btn-sm"
                    onClick={handleExport}
                    disabled={!filteredRows.length}
                  >
                    Export Filtered CSV
                  </button>
                </div>

                <div className="table-responsive" style={{ maxHeight: "60vh" }}>
                  <table className="table table-bordered table-hover table-sm align-middle">
                    <thead className="table-light">
                      <tr>
                        {headers.map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                      {/* Filter row */}
                      <tr>
                        {headers.map((h) => (
                          <th key={h}>
                            <input
                              type="text"
                              className="form-control form-control-sm"
                              placeholder="Filter"
                              value={filters[h] || ""}
                              onChange={(e) =>
                                handleFilterChange(h, e.target.value)
                              }
                            />
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filteredRows.map((row, idx) => (
                        <tr key={idx}>
                          {headers.map((h) => (
                            <td key={h}>{row[h]}</td>
                          ))}
                        </tr>
                      ))}
                      {filteredRows.length === 0 && (
                        <tr>
                          <td
                            colSpan={headers.length}
                            className="text-center text-muted"
                          >
                            No matching rows.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </>
            )}

            {headers.length === 0 && !error && (
              <p className="text-muted mt-2">
                Upload a CSV file to view students in a spreadsheet-like table
                with filters.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewStudentsPage;
