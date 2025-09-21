import React from "react";

export default function Dashboard({ stats }) {
  return (
    <div
      style={{
        width: "250px",
        background: "#fafafa",
        padding: "10px",
        overflowY: "auto",
      }}
    >
      <h3>FRA Progress</h3>
      <ul>
        <li>Total Claims: {stats.totalClaims || 0}</li>
        <li>Approved: {stats.approved || 0}</li>
        <li>Rejected: {stats.rejected || 0}</li>
        <li>Filed: {stats.filed || 0}</li>
        <li>Distributed: {stats.distributed || 0}</li>
        <li>Total Area (ha): {stats.totalArea || 0}</li>
      </ul>
    </div>
  );
}
