import React, { useState } from "react";
import { API } from "../api";
import { FaUpload } from "react-icons/fa";

export default function UploadForm() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    if (!file) return setMessage("⚠️ Please select a file first.");
    const fd = new FormData();
    fd.append("file", file);
    try {
      const resp = await API.post("/upload/image", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setMessage(
        "✅ Uploaded. Extracted holder: " + (resp.data.claim.holderName || "N/A")
      );
    } catch (err) {
      console.error(err);
      setMessage("❌ Upload failed: " + (err.response?.data?.error || err.message));
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-green-50 to-white p-6">
      <div className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-lg border border-gray-100">
        <div className="text-center mb-6">
          <h3 className="text-3xl font-extrabold text-gray-800 mb-2">
            Upload FRA Document
          </h3>
          <p className="text-gray-500">
            Select a scanned image or PDF of the FRA claim to extract information automatically
          </p>
        </div>

        <form onSubmit={submit} className="space-y-6">
          <label className="flex flex-col items-center justify-center w-full h-48 border-4 border-dashed border-gray-300 rounded-xl cursor-pointer bg-gray-50 hover:bg-green-50 transition duration-300">
            <FaUpload className="text-4xl text-green-500 mb-2" />
            <span className="text-gray-500 text-lg">
              {file ? file.name : "Click or drag file to upload"}
            </span>
            <input
              type="file"
              accept="image/*,application/pdf"
              onChange={(e) => setFile(e.target.files[0])}
              className="hidden"
            />
          </label>

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-2xl shadow-lg font-semibold text-lg hover:bg-green-700 transition duration-300 flex justify-center items-center space-x-2"
          >
            <FaUpload /> <span>Upload & Extract</span>
          </button>
        </form>

        {message && (
          <p
            className={`mt-6 text-center font-medium text-lg ${
              message.startsWith("✅")
                ? "text-green-600"
                : message.startsWith("❌")
                ? "text-red-600"
                : "text-yellow-600"
            }`}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
