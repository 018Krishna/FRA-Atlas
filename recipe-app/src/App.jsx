import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import VanAdhikarPortal from "./pages/VanAdhikarPortal";
import Login from "./pages/Login";
import AdminRegister from "./pages/Register";
import ChangePassword from "./pages/ChangePassword";
import ClaimsList from "./pages/ClaimsList";

// Components
import ReviewExtraction from "./components/ReviewExtraction";
import UploadForm from "./components/UploadForm";
import AtlasMap from "./components/AtlasMap";
import MapView from "./components/MapView";
import SideBar from "./components/Sidebar";

function App() {
  const [uploadedData, setUploadedData] = useState(null);
  const [filters, setFilters] = useState({}); // shared filters for Map + Sidebar

  // ✅ This function will be passed to UploadForm
  const handleUploaded = (data) => {
    console.log("✅ File uploaded successfully:", data);
    setUploadedData(data); // save to state so we can use it later
  };

  return (
    <Router>
      <main className="min-h-screen bg-gray-50">
        <Routes>
          {/* Authentication + Admin */}
          <Route path="/" element={<VanAdhikarPortal />} />
          <Route path="/register" element={<AdminRegister />} />
          <Route path="/login" element={<Login />} />
          <Route path="/change-password" element={<ChangePassword />} />

          {/* FRA Features */}
          <Route path="/extract" element={<ReviewExtraction />} />
          <Route path="/atlas" element={<AtlasMap />} />
          <Route path="/list" element={<ClaimsList />} />

          {/* Upload with handler */}
          <Route
            path="/upload"
            element={<UploadForm onUploaded={handleUploaded} />}
          />

          {/* ✅ Map + Sidebar combined */}
          <Route
            path="/map"
            element={
              <div style={{ display: "flex", height: "100vh", width: "100%" }}>
                <SideBar filters={filters} setFilters={setFilters} />
                <div style={{ flex: 1 }}>
                  <MapView filters={filters} />
                </div>
              </div>
            }
          />
        </Routes>

        {/* ✅ Show uploaded data preview below */}
        {uploadedData && (
          <div className="p-4 m-4 bg-white shadow rounded">
            <h2 className="text-lg font-semibold mb-2">Uploaded File Info</h2>
            <pre className="bg-gray-100 p-2 rounded text-sm">
              {JSON.stringify(uploadedData, null, 2)}
            </pre>
          </div>
        )}
      </main>
    </Router>
  );
}

export default App;
