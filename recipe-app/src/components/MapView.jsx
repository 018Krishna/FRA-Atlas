import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, GeoJSON, Marker, Popup } from "react-leaflet";
import axios from "axios";
import "leaflet/dist/leaflet.css";

export default function MapView({ filters }) {
  const [villages, setVillages] = useState([]);
  const [claims, setClaims] = useState([]);
  const [assets, setAssets] = useState([]);
  const [mapType, setMapType] = useState("street");

  // Fetch all data once
  useEffect(() => {
    async function fetchData() {
      try {
        const [vRes, cRes, aRes] = await Promise.all([
          axios.get("http://localhost:8080/api/villages"),
          axios.get("http://localhost:8080/api/claims"),
          axios.get("http://localhost:8080/api/assets"),
        ]);

        setVillages(Array.isArray(vRes.data) ? vRes.data : []);
        setClaims(Array.isArray(cRes.data) ? cRes.data : []);
        setAssets(Array.isArray(aRes.data) ? aRes.data : []);
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    }

    fetchData();
  }, []);

  // Filtered data computed dynamically
  const filteredVillages = villages.filter((v) =>
    filters.state ? v.state?.toLowerCase() === filters.state.toLowerCase() : true
  );

  const filteredClaims = claims.filter((c) =>
    filters.tribe ? c.tribe?.toLowerCase() === filters.tribe.toLowerCase() : true
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4 flex flex-col items-center">
      {/* Header */}
      <div className="w-full max-w-6xl mb-4 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-1">🌲 FRA Interactive Map</h1>
        <p className="text-gray-500 mb-3">
          Explore villages, claims, and social assets. Click on a feature for details.
        </p>

        {/* Map Type Toggle */}
        <div className="flex justify-center space-x-3">
          <button
            className={`px-4 py-2 rounded-full font-semibold transition ${
              mapType === "street"
                ? "bg-green-600 text-white"
                : "bg-white border border-gray-300 text-gray-600 hover:bg-green-50"
            }`}
            onClick={() => setMapType("street")}
          >
            Street Map
          </button>
          <button
            className={`px-4 py-2 rounded-full font-semibold transition ${
              mapType === "satellite"
                ? "bg-green-600 text-white"
                : "bg-white border border-gray-300 text-gray-600 hover:bg-green-50"
            }`}
            onClick={() => setMapType("satellite")}
          >
            Satellite
          </button>
        </div>
      </div>

      {/* Map Container */}
      <div className="w-full max-w-6xl rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
        <MapContainer center={[22.5, 80]} zoom={5} style={{ height: "80vh", width: "100%" }}>
          <TileLayer
            url={
              mapType === "street"
                ? "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                : "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            }
            attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
          />

          {/* Villages */}
          {filteredVillages.map((village) => (
            <GeoJSON
              key={village._id}
              data={village.geometry}
              style={{ color: "#3B82F6", weight: 2, fillOpacity: 0.1 }}
            >
              <Popup className="text-sm font-medium text-gray-700">
                <strong>{village.name}</strong>
                <br />
                {village.state} - {village.district}
              </Popup>
            </GeoJSON>
          ))}

          {/* Claims */}
          {filteredClaims.map((claim) => (
            <GeoJSON
              key={claim._id}
              data={claim.geometry}
              style={{
                color:
                  claim.status === "approved"
                    ? "#10B981"
                    : claim.status === "verified"
                    ? "#F59E0B"
                    : claim.status === "rejected"
                    ? "#EF4444"
                    : "#6B7280",
                weight: 2,
                fillOpacity: 0.3,
              }}
            >
              <Popup className="text-sm font-medium text-gray-700">
                <strong>{claim.claimantName}</strong>
                <br />
                Type: {claim.claimType}
                <br />
                Tribe: {claim.tribe}
                <br />
                Status: {claim.status}
                <br />
                Area: {claim.area} ha
              </Popup>
            </GeoJSON>
          ))}

          {/* Assets */}
          {assets.map((asset) => (
            <Marker
              key={asset._id}
              position={[asset.geometry.coordinates[1], asset.geometry.coordinates[0]]}
            >
              <Popup className="text-sm font-medium text-gray-700">
                <strong>{asset.name}</strong>
                <br />
                Type: {asset.type}
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
