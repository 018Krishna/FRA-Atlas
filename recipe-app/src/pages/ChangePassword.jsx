import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function ChangePassword() {
  const [newPassword, setNewPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);
  const navigate = useNavigate();

  // temp token stored on login if mustChangePassword
  const tempToken = typeof window !== 'undefined' ? localStorage.getItem('tempToken') : null;

  useEffect(() => {
    if (!tempToken) {
      // redirect to login if no temp token
      navigate('/login');
    }
  }, [tempToken, navigate]);

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg(null);
    if (newPassword !== confirm) return setMsg({ type: 'error', text: 'Passwords do not match' });
    setLoading(true);
    try {
      const res = await axios.post(
        '/api/auth/change-password',
        { newPassword },
        { headers: { Authorization: `Bearer ${tempToken}` } }
      );
      setMsg({ type: 'success', text: res.data.message });
      localStorage.removeItem('tempToken');
      // redirect to login after short delay
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setMsg({ type: 'error', text: err?.response?.data?.message || 'Failed' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow">
        <h3 className="text-xl font-bold mb-2">Change Password</h3>
        <p className="text-sm text-gray-500 mb-4">Set a secure password (minimum 8 characters)</p>

        {msg && <div className={`mb-4 p-3 rounded ${msg.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>{msg.text}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="password" required placeholder="New Password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="w-full p-3 border rounded-lg" />
          <input type="password" required placeholder="Confirm Password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className="w-full p-3 border rounded-lg" />

          <button disabled={loading} className="w-full bg-green-700 text-white py-2 rounded-full font-semibold hover:bg-green-800">
            {loading ? 'Saving...' : 'Save New Password'}
          </button>
        </form>
      </div>
    </div>
  );
}
