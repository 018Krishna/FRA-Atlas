import React from "react";

export default function Sidebar({ filters, setFilters }) {
  return (
    <div className="w-64 p-6 bg-white shadow-lg rounded-2xl space-y-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">🔍 Filters</h3>

      {/* State Filter */}
      <div className="flex flex-col">
        <label className="text-gray-600 font-medium mb-1">State</label>
        <select
          value={filters.state || ""}
          onChange={(e) => setFilters({ ...filters, state: e.target.value })}
          className="p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-200 hover:border-green-400 transition"
        >
          <option value="">All</option>
          <option value="Madhya Pradesh">Madhya Pradesh</option>
          <option value="Odisha">Odisha</option>
          <option value="Tripura">Tripura</option>
          <option value="Telangana">Telangana</option>
        </select>
      </div>

      {/* Tribe Filter */}
      <div className="flex flex-col">
        <label className="text-gray-600 font-medium mb-1">Tribe</label>
        <select
          value={filters.tribe || ""}
          onChange={(e) => setFilters({ ...filters, tribe: e.target.value })}
          className="p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-200 hover:border-green-400 transition"
        >
          <option value="">All</option>
          <option value="Gond">Gond</option>
          <option value="Baiga">Baiga</option>
          <option value="Tripuri">Tripuri</option>
          <option value="Kolam">Kolam</option>
        </select>
      </div>
    </div>
  );
}
