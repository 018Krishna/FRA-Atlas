import React, { useEffect, useState } from "react";
import { API } from "../api";
import { useNavigate } from "react-router-dom";

export default function ClaimsList() {
  const [claims, setClaims] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchClaims() {
      try {
        const res = await API.get("/claims");
        const data = Array.isArray(res.data.data) ? res.data.data : [];
        setClaims(data);
      } catch (err) {
        console.error("❌ Failed to fetch claims:", err);
      }
    }
    fetchClaims();
  }, []);

  const goToMap = (lng, lat, id) => {
    navigate(`/atlas?lng=${lng}&lat=${lat}&id=${id}`);
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-gray-800 flex items-center gap-2">
        📋 All Claims
      </h1>

      <div className="overflow-x-auto shadow-lg rounded-lg border border-gray-200 bg-white">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
            <tr>
              <th className="px-6 py-3 text-left font-semibold uppercase tracking-wider">
                Holder Name
              </th>
              <th className="px-6 py-3 text-left font-semibold uppercase tracking-wider">
                Aadhar
              </th>
              <th className="px-6 py-3 text-left font-semibold uppercase tracking-wider">
                Village
              </th>
              <th className="px-6 py-3 text-left font-semibold uppercase tracking-wider">
                District
              </th>
              <th className="px-6 py-3 text-left font-semibold uppercase tracking-wider">
                Claim Type
              </th>
              <th className="px-6 py-3 text-left font-semibold uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left font-semibold uppercase tracking-wider">
                Area of Land
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {claims.length > 0 ? (
              claims.map((c, i) => {
                const [lng, lat] = c.coordinates?.coordinates || [0, 0];
                return (
                  <tr
                    key={c._id}
                    className={`hover:bg-blue-50 transition ${
                      i % 2 === 0 ? "bg-white" : "bg-gray-50"
                    }`}
                  >
                    <td className="px-6 py-4 font-medium text-gray-800">
                      {c.holderName}
                    </td>
                    <td className="px-6 py-4 text-gray-600">{c.aadhar}</td>
                    <td className="px-6 py-4 text-gray-600">{c.village}</td>
                    <td className="px-6 py-4 text-gray-600">
                      {c.district || "—"}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          c.claimType === "IFR"
                            ? "bg-green-100 text-green-700"
                            : c.claimType === "CR"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {c.claimType}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          c.status === "Approved"
                            ? "bg-green-100 text-green-700"
                            : c.status === "Pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : c.status === "Rejected"
                            ? "bg-red-100 text-red-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {c.status}
                      </span>
                    </td>
                    <td
                      className="px-6 py-4 text-blue-600 underline cursor-pointer hover:text-blue-800"
                      onClick={() => goToMap(lng, lat, c._id)}
                    >
                      {c.areaOfLand}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  className="px-6 py-4 text-center text-gray-500"
                  colSpan="7"
                >
                  No claims found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
