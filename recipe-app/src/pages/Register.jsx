import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function RegisterOfficial() {
  const [form, setForm] = useState({
    name: "",
    designation: "",
    postingState: "",
    postingDistrict: "",
    email: "",
    mobile: "",
    role: "district",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  function onChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    if (form.password !== form.confirmPassword) {
      setMessage({ type: "error", text: "Passwords do not match!" });
      setLoading(false);
      return;
    }

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/admin/create-user`,
        form
      );

      setMessage({
        type: "success",
        text: res.data.message || "Official account created successfully.",
      });

      // reset form
      setForm({
        name: "",
        designation: "",
        postingState: "",
        postingDistrict: "",
        email: "",
        mobile: "",
        role: "district",
        password: "",
        confirmPassword: "",
      });
    } catch (err) {
      setMessage({
        type: "error",
        text: err?.response?.data?.message || "Registration failed",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center px-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-8">
        <h1 className="text-2xl font-bold text-green-800 mb-2">
          Admin – Create Government Official
        </h1>
        <p className="text-sm text-gray-500 mb-6">
          This form allows only admins to manually create government official
          accounts.
        </p>

        {/* ✅ Success / Error Messages */}
        {message && (
          <div
            className={`mb-4 p-3 rounded-lg text-sm font-medium ${
              message.type === "success"
                ? "bg-green-100 text-green-800 border border-green-300"
                : "bg-red-100 text-red-800 border border-red-300"
            }`}
          >
            {message.text}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="grid gap-4 grid-cols-1 md:grid-cols-2"
        >
          <input
            required
            name="name"
            value={form.name}
            onChange={onChange}
            placeholder="Full Name"
            className="p-3 border rounded-lg focus:ring-2 focus:ring-green-400"
          />
          <input
            required
            name="designation"
            value={form.designation}
            onChange={onChange}
            placeholder="Designation"
            className="p-3 border rounded-lg focus:ring-2 focus:ring-green-400"
          />
          <input
            name="postingState"
            value={form.postingState}
            onChange={onChange}
            placeholder="Posting State"
            className="p-3 border rounded-lg focus:ring-2 focus:ring-green-400"
          />
          <input
            name="postingDistrict"
            value={form.postingDistrict}
            onChange={onChange}
            placeholder="Posting District"
            className="p-3 border rounded-lg focus:ring-2 focus:ring-green-400"
          />
          <input
            required
            type="email"
            name="email"
            value={form.email}
            onChange={onChange}
            placeholder="Official Email (name@nic.in)"
            className="p-3 border rounded-lg focus:ring-2 focus:ring-green-400"
          />
          <input
            required
            type="tel"
            pattern="[0-9]{10}"
            name="mobile"
            value={form.mobile}
            onChange={onChange}
            placeholder="Mobile Number"
            className="p-3 border rounded-lg focus:ring-2 focus:ring-green-400"
          />

          {/* ✅ Password fields */}
          <input
            required
            type="password"
            name="password"
            value={form.password}
            onChange={onChange}
            placeholder="Password"
            className="p-3 border rounded-lg focus:ring-2 focus:ring-green-400"
          />
          <input
            required
            type="password"
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={onChange}
            placeholder="Confirm Password"
            className="p-3 border rounded-lg focus:ring-2 focus:ring-green-400"
          />

          <select
            name="role"
            value={form.role}
            onChange={onChange}
            className="p-3 border rounded-lg focus:ring-2 focus:ring-green-400 md:col-span-2"
          >
            <option value="district">District User</option>
            <option value="state">State User</option>
            <option value="nodal">Nodal Officer</option>
          </select>

          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-700 text-white py-3 rounded-xl font-semibold shadow hover:bg-green-800 transition-all duration-200"
            >
              {loading ? "Creating Account..." : "Create Official Account"}
            </button>
          </div>
        </form>

        {/* ✅ Login link */}
        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Already registered?{" "}
            <Link
              to="/login"
              className="text-green-700 font-semibold hover:underline"
            >
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
