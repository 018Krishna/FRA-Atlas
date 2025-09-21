import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useLocation } from "react-router-dom";
import { API } from "../api";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Default blue marker
const blueIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Highlighted red marker
const redIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

export default function AtlasMap() {
  const [claims, setClaims] = useState([]);
  const [mapType, setMapType] = useState("street"); // street or satellite
  const location = useLocation();

  const params = new URLSearchParams(location.search);
  const lng = parseFloat(params.get("lng"));
  const lat = parseFloat(params.get("lat"));
  const claimId = params.get("id");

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


  return (
    <div className="min-h-screen bg-gray-50 p-6 flex flex-col items-center">
      {/* Header */}
      <div className="w-full max-w-6xl mb-6 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">📍 FRA Claims Map</h1>
        <p className="text-gray-500">
          Explore all Forest Rights Act claims. Click a marker to view details.
        </p>
        <div className="mt-4 flex justify-center space-x-4">
          <button
            onClick={() => setMapType("street")}
            className={`px-4 py-2 rounded-full font-semibold transition ${
              mapType === "street"
                ? "bg-green-600 text-white"
                : "bg-white border border-gray-300 text-gray-600 hover:bg-green-50"
            }`}
          >
            Street Map
          </button>
          <button
            onClick={() => setMapType("satellite")}
            className={`px-4 py-2 rounded-full font-semibold transition ${
              mapType === "satellite"
                ? "bg-green-600 text-white"
                : "bg-white border border-gray-300 text-gray-600 hover:bg-green-50"
            }`}
          >
            Satellite
          </button>
        </div>
      </div>

      {/* Map container */}
      <div className="w-full max-w-6xl rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
        <MapContainer
          center={lat && lng ? [lat, lng] : [22.9734, 78.6569]} // fallback center of India
          zoom={lat && lng ? 14 : 5}
          style={{ height: "80vh", width: "100%" }}
        >
          <TileLayer
            url={
              mapType === "street"
                ? "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                : "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            }
            attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
          />

          {claims.map((c) => {
            if (!c.coordinates?.coordinates) return null;
            const [cLng, cLat] = c.coordinates.coordinates;

            return (
              <Marker
                key={c._id}
                position={[cLat, cLng]}
                icon={c._id === claimId ? redIcon : blueIcon}
              >
                <Popup>
                  <div className="font-semibold text-gray-800">{c.holderName}</div>
                  <div className="text-gray-600 text-sm">
                    Village: {c.village || "—"}
                  </div>
                  <div className="text-gray-600 text-sm">Area: {c.areaOfLand || "—"}</div>
                  <div className="text-gray-600 text-sm">Status: {c.status || "—"}</div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>
    </div>
  );
}
