import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const AdminLogin = () => {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await fetch('http://localhost:5000/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });

      const data = await response.json();

      if (response.ok) {
        // Save the authentication token locally
        localStorage.setItem('adminToken', data.token);
        navigate('/admin/dashboard'); // Redirect to your management portal
      } else {
        setError(data.message || 'Invalid luxury credentials.');
      }
    } catch (err) {
      setError('Server connection error. Please ensure backend is running.');
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6 relative overflow-hidden">
      {/* Background Spotlight Accent */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(212,175,55,0.1),_transparent_50%)]" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="w-full max-w-md bg-zinc-900/40 backdrop-blur-xl border border-goldDark/20 p-10 md:p-12 relative z-10 shadow-2xl"
      >
        {/* Elegant Accent Corners */}
        <div className="absolute -top-[1px] -left-[1px] w-6 h-6 border-t border-l border-goldLight" />
        <div className="absolute -bottom-[1px] -right-[1px] w-6 h-6 border-b border-r border-goldLight" />

        <div className="text-center mb-8">
          <h2 className="text-3xl font-serif font-bold tracking-widest text-goldLight uppercase">Staff Access</h2>
          <p className="text-[10px] tracking-[0.3em] text-white/40 uppercase mt-2">Varikkan's Administration</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-[11px] uppercase tracking-widest text-white/60 mb-2">Admin ID</label>
            <input 
              type="text" 
              name="username"
              value={credentials.username}
              onChange={handleChange}
              required
              className="w-full bg-black/60 border border-white/10 px-4 py-3 text-white text-sm tracking-wide focus:outline-none focus:border-goldLight transition-colors font-sans" 
              placeholder="Enter admin ID"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-widest text-white/60 mb-2">Secret Password</label>
            <input 
              type="password" 
              name="password"
              value={credentials.password}
              onChange={handleChange}
              required
              className="w-full bg-black/60 border border-white/10 px-4 py-3 text-white text-sm tracking-wide focus:outline-none focus:border-goldLight transition-colors font-sans" 
              placeholder="••••••••"
            />
          </div>

          {error && (
            <p className="text-xs text-red-400 font-sans tracking-wide italic text-center">
              ⚠ {error}
            </p>
          )}

          <button 
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-goldDark via-goldLight to-goldDark text-black text-[11px] font-bold tracking-[0.3em] uppercase hover:scale-[1.02] transition-transform shadow-[0_0_20px_rgba(212,175,55,0.2)]"
          >
            Authenticate
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default AdminLogin;