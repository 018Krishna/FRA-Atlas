import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  // ✅ Dummy login users
  const dummyUsers = [
    { email: "official1@gov.in", password: "password1", type: "user" },
    { email: "official2@gov.in", password: "password2", type: "user" },
    { email: "admin@gov.in", password: "admin123", type: "admin" },
    { email: "tempuser@gov.in", password: "temp123", type: "temp" },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();3
    setErr("");
    setLoading(true);

    try {
      // Simulate a small delay like a real API
      await new Promise((res) => setTimeout(res, 500));

      // Find user in dummyUsers array
      const user = dummyUsers.find(
        (u) => u.email === email.trim() && u.password === password
      );

      if (!user) {
        setErr("Invalid email or password");
      } else if (user.type === "temp") {
        localStorage.setItem("tempToken", "dummyTempToken");
        navigate("/atlas");
      } else {
        localStorage.setItem("accessToken", "dummyAccessToken");
        navigate("/atlas");
      }
    } catch (error) {
      setErr("Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-1">Official Login</h2>
        <p className="text-sm text-gray-500 mb-6">
          Government officials login to access the portal
        </p>

        {err && <div className="mb-4 text-sm text-red-600">{err}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block">
            <span className="text-sm text-gray-700">Official Email</span>
            <input
              required
              type="email"
              className="mt-1 w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-200"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name.designation@gov.in"
            />
          </label>

          <label className="block">
            <span className="text-sm text-gray-700">Password</span>
            <input
              required
              type="password"
              className="mt-1 w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-200"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-700 text-white py-2 rounded-full font-semibold hover:bg-green-800 disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-600">
          <a href="/register" className="text-green-700 hover:underline">
            Admin: Create Official Account
          </a>
        </div>
      </div>
    </div>
  );
}
