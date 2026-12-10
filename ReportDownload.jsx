import React from "react";
import axios from "axios";

export default function ReportDownload() {
  const downloadReport = async () => {
    const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/reports/monthly`, {
      responseType: "blob",
    });
    const url = window.URL.createObjectURL(new Blob([res.data]));
    const a = document.createElement("a");
    a.href = url;
    a.download = "monthly_report.xlsx";
    a.click();
  };

  return (
    <button
      onClick={downloadReport}
      className="bg-green-600 text-white px-4 py-2 rounded"
    >
      Download Monthly Report
    </button>
  );
}
