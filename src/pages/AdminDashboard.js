import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaLock, FaUserShield, FaTrash, FaEdit, FaPlusCircle } from 'react-icons/fa';

const AdminDashboard = () => {
  // 🔑 Auth Session State Tracking
  const [token, setToken] = useState(localStorage.getItem('adminToken') || '');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  // 🍔 Menu Management Dashboard State
  const [dishes, setDishes] = useState([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Starters');
  const [description, setDescription] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [globalMessage, setGlobalMessage] = useState({ text: '', isError: false });

  // Fetch items from database cluster upon successful login initialization
  useEffect(() => {
    if (token) {
      fetchDishes();
    }
  }, [token]);

  const fetchDishes = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/menu');
      const data = await res.json();
      setDishes(Array.isArray(data) ? data : []);
    } catch (err) {
      triggerNotification('Could not load database items.', true);
    }
  };

  const triggerNotification = (text, isError = false) => {
    setGlobalMessage({ text, isError });
    setTimeout(() => setGlobalMessage({ text: '', isError: false }), 5000);
  };

  // 🔐 STAFF LOGIN HANDLER
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    try {
      const res = await fetch('http://localhost:5000/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();

      if (data.success) {
        localStorage.setItem('adminToken', data.token);
        setToken(data.token);
      } else {
        setAuthError(data.message || 'Invalidadministrative security credentials.');
      }
    } catch (err) {
      setAuthError('Connection failure to auth channels.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setToken('');
    setDishes([]);
  };

  // 📝 ADD AND UPDATE DATABASE DISH HANDLER
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    
    const formData = new FormData();
    formData.append('name', name);
    formData.append('price', price);
    formData.append('category', category);
    formData.append('description', description);
    if (imageFile) {
      formData.append('imageFile', imageFile);
    }

    const url = editingId 
      ? `http://localhost:5000/api/menu/${editingId}` 
      : 'http://localhost:5000/api/menu';
    
    const method = editingId ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method: method,
        headers: { 
          // 🛡️ CRITICAL: Attaches your secure session token directly to the backend middleware pipeline
          'Authorization': `Bearer ${token}` 
        },
        body: formData
      });
      const data = await res.json();

      if (res.ok) {
        triggerNotification(editingId ? 'Item updated successfully!' : 'New creation appended successfully!');
        clearForm();
        fetchDishes();
      } else {
        triggerNotification(data.message || 'Operation failed.', true);
      }
    } catch (err) {
      triggerNotification('Network transmission error.', true);
    }
  };

  // 🗑️ DELETE DISH HANDLER
  const handleDeleteItem = async (id) => {
    if (!window.confirm('Are you completely sure you want to remove this delicacy?')) return;
    try {
      const res = await fetch(`http://localhost:5000/api/menu/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        triggerNotification('Item completely removed from database cluster.');
        fetchDishes();
      } else {
        const data = await res.json();
        triggerNotification(data.message || 'Deletion rejected.', true);
      }
    } catch (err) {
      triggerNotification('Network communication error.', true);
    }
  };

  const startEdit = (item) => {
    setEditingId(item._id);
    setName(item.name);
    setPrice(item.price);
    setCategory(item.category);
    setDescription(item.description);
  };

  const clearForm = () => {
    setEditingId(null);
    setName('');
    setPrice('');
    setCategory('Starters');
    setDescription('');
    setImageFile(null);
    const fileInput = document.getElementById('imageFileInput');
    if (fileInput) fileInput.value = '';
  };

  // -------------------------------------------------------------
  // 🔑 VIEW CONDITIONAL 1: STAFF AUTHENTICATION SCREEN (RENDERED IF NO TOKEN EXISTS)
  // -------------------------------------------------------------
  if (!token) {
    return (
      <div className="relative min-h-[85vh] bg-black flex items-center justify-center px-4 overflow-hidden font-sans">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(212,175,55,0.08),_transparent_60%)] pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 w-full max-w-md bg-zinc-950 border border-goldDark/20 p-8 rounded-sm shadow-2xl text-white"
        >
          {/* Header styling */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-serif font-bold text-goldLight tracking-[0.15em] uppercase">Staff Portal</h2>
            <p className="text-[10px] tracking-widest text-white/40 uppercase mt-1">Administrative Security Access</p>
            <div className="h-[1px] w-12 bg-goldLight/30 mx-auto mt-4" />
          </div>

          {authError && (
            <div className="bg-red-950/40 border border-red-500/30 text-red-400 text-xs py-2.5 px-4 mb-5 text-center tracking-wide rounded-sm animate-shake">
              {authError}
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-5 text-left">
            <div>
              <label className="block text-[10px] tracking-widest text-white/50 uppercase mb-2">Administrative ID</label>
              <div className="relative flex items-center">
                <FaUserShield className="absolute left-3.5 text-goldLight/40 text-sm" />
                <input 
                  type="text" 
                  required 
                  placeholder="XXXXXXXXXX"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-black border border-white/10 pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:border-goldLight text-white tracking-widest transition-colors rounded-xs" 
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] tracking-widest text-white/50 uppercase mb-2">Security Password</label>
              <div className="relative flex items-center">
                <FaLock className="absolute left-3.5 text-goldLight/40 text-sm" />
                <input 
                  type="password" 
                  required 
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-black border border-white/10 pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:border-goldLight text-white tracking-widest transition-colors rounded-xs" 
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-goldDark via-goldLight to-goldDark text-black text-xs font-bold tracking-[0.2em] uppercase transition-all shadow-[0_4px_15px_rgba(212,175,55,0.1)] hover:opacity-95 active:scale-[0.99] mt-2 rounded-xs"
            >
              Establish Session
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // 🖥️ VIEW CONDITIONAL 2: AUTHORIZED LIVE DATABASE WORKBENCH 
  // -------------------------------------------------------------
  return (
    <div className="min-h-screen bg-black text-white px-6 py-12 md:px-12 max-w-7xl mx-auto font-sans">
      
      {/* Upper Status Notifications Context Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-white/10 pb-6 mb-10">
        <div className="text-left">
          <h2 className="text-3xl font-serif font-bold text-goldLight tracking-wider uppercase">Culinary Dashboard</h2>
          <p className="text-[10px] tracking-widest text-white/40 uppercase mt-1">Live Database Cluster Manipulation Pipeline</p>
        </div>
        <button 
          onClick={handleLogout}
          className="mt-4 md:mt-0 px-4 py-1.5 border border-red-500/30 text-red-400 text-[10px] uppercase tracking-widest hover:bg-red-950/20 transition-all rounded-xs self-start md:self-auto"
        >
          Terminate Session
        </button>
      </div>

      {/* Global Status Banner Alert Channels */}
      {globalMessage.text && (
        <div className={`w-full py-3 px-6 mb-8 text-center text-xs tracking-wide border rounded-sm ${globalMessage.isError ? 'bg-red-950/40 border-red-500/30 text-red-400' : 'bg-goldDark/5 border-goldLight/20 text-goldLight'}`}>
          {globalMessage.text}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* LEFT COLUMN: INTERACTIVE APPEND/EDIT CREATION CONTROL MATRIX */}
        <div className="lg:col-span-4 text-left">
          <div className="border border-goldDark/20 bg-zinc-950/50 p-6 rounded-sm relative">
            <div className="absolute top-0 left-0 w-6 h-[1px] bg-goldLight" />
            <div className="absolute top-0 left-0 w-[1px] h-6 bg-goldLight" />
            
            <h3 className="text-sm font-serif font-bold text-goldLight tracking-[0.15em] uppercase mb-6 flex items-center gap-2">
              <FaPlusCircle className="text-xs" />
              {editingId ? 'Modify Menu Entity' : 'Add New Creation'}
            </h3>

            <form onSubmit={handleFormSubmit} className="space-y-5">
              <div>
                <label className="block text-[10px] tracking-widest text-white/40 uppercase mb-1.5">Item/Dish Name</label>
                <input 
                  type="text" required placeholder="e.g. Chicken Biriyani" value={name} onChange={(e) => setName(e.target.value)}
                  className="w-full bg-black border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-goldLight rounded-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] tracking-widest text-white/40 uppercase mb-1.5">Price (INR)</label>
                  <input 
                    type="number" required placeholder="150" value={price} onChange={(e) => setPrice(e.target.value)}
                    className="w-full bg-black border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-goldLight rounded-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-widest text-white/40 uppercase mb-1.5">Category</label>
                  <select 
                    value={category} onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-black border border-white/10 px-2 py-2 text-xs text-white focus:outline-none focus:border-goldLight h-[34px] rounded-xs"
                  >
                    <option value="Starters">Starters</option>
                    <option value="Main Course">Main Course</option>
                    <option value="Desserts">Desserts</option>
                    <option value="Beverages">Beverages</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] tracking-widest text-white/40 uppercase mb-1.5">Upload Dish Image File</label>
                <input 
                  type="file" id="imageFileInput" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])}
                  className="w-full bg-black border border-white/10 px-3 py-1.5 text-xs text-white/60 focus:outline-none focus:border-goldLight file:bg-zinc-900 file:border-0 file:text-white/80 file:text-[10px] file:uppercase file:tracking-widest file:px-3 file:py-1 file:mr-3 file:cursor-pointer rounded-xs"
                />
              </div>

              <div>
                <label className="block text-[10px] tracking-widest text-white/40 uppercase mb-1.5">Description / Ingredients</label>
                <textarea 
                  required rows="4" placeholder="Describe flavor composition context details..." value={description} onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-black border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-goldLight resize-none rounded-xs leading-relaxed"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button 
                  type="submit"
                  className="flex-grow py-2.5 bg-gradient-to-r from-goldDark via-goldLight to-goldDark text-black text-[10px] font-bold tracking-widest uppercase transition-all hover:opacity-90 rounded-xs"
                >
                  {editingId ? 'Commit Modifications' : 'Append to Menu'}
                </button>
                {editingId && (
                  <button 
                    type="button" onClick={clearForm}
                    className="px-4 py-2.5 border border-white/10 text-white/60 text-[10px] uppercase tracking-widest hover:text-white transition-colors rounded-xs"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* RIGHT COLUMN: RECTILINEAR ACTIVE LOGS DATABASE TABLE DISPLAY GRID */}
        <div className="lg:col-span-8 text-left">
          <h3 className="text-sm font-serif font-bold text-goldLight tracking-[0.15em] uppercase mb-6">Active Live Database Items</h3>
          
          {dishes.length === 0 ? (
            <div className="border border-white/5 bg-zinc-950/20 p-12 text-center rounded-sm">
              <p className="text-xs text-white/40 italic">No active configurations returned from MongoDB servers cluster.</p>
            </div>
          ) : (
            <div className="border border-white/10 bg-zinc-950/20 overflow-x-auto rounded-sm">
              <table className="w-full border-collapse text-left text-xs min-w-[500px]">
                <thead>
                  <tr className="border-b border-white/10 bg-black text-[10px] tracking-widest uppercase text-white/40">
                    <th className="py-4 px-5 font-normal">Dish</th>
                    <th className="py-4 px-4 font-normal">Category</th>
                    <th className="py-4 px-4 font-normal">Price</th>
                    <th className="py-4 px-5 font-normal text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {dishes.map((item) => (
                    <tr key={item._id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-4 px-5 max-w-xs">
                        <div className="font-serif font-bold text-white tracking-wide">{item.name}</div>
                        <div className="text-[10px] text-white/40 truncate mt-0.5 max-w-[260px]">{item.description}</div>
                      </td>
                      <td className="py-4 px-4 text-white/70 font-sans tracking-wide">{item.category}</td>
                      <td className="py-4 px-4 font-sans text-goldLight font-semibold">₹{item.price}</td>
                      <td className="py-4 px-5 text-right font-sans">
                        <div className="flex items-center justify-end space-x-3">
                          <button 
                            onClick={() => startEdit(item)}
                            className="p-1.5 text-white/40 hover:text-goldLight border border-transparent hover:border-goldLight/20 rounded-xs transition-all"
                            title="Edit Record"
                          >
                            <FaEdit className="text-xs" />
                          </button>
                          <button 
                            onClick={() => handleDeleteItem(item._id)}
                            className="p-1.5 text-white/40 hover:text-red-400 border border-transparent hover:border-red-500/20 rounded-xs transition-all"
                            title="Purge Record"
                          >
                            <FaTrash className="text-xs" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;