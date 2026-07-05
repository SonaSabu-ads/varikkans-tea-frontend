import Legal from './pages/Legal';
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Menu from './pages/Menu'; 
import Story from './pages/Story';
import Contact from './pages/Contact';
import Footer from './components/Footer'; 
import AdminDashboard from './pages/AdminDashboard'; 

import { motion } from 'framer-motion';

const Home = () => {
  return (
    <div className="relative min-h-screen bg-black flex flex-col items-center justify-center overflow-hidden">
      
      {/* Dynamic Background Spotlight */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(212,175,55,0.15),_transparent_50%)]" />
      
      {/* Floating Cinematic Glow */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-goldLight/10 rounded-full blur-[120px] pointer-events-none"
      />

      {/* Main Luxury Frame */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative z-10 p-1 md:p-2 bg-gradient-to-br from-goldDark/40 via-transparent to-goldDark/40"
      >
        <div className="bg-black/90 px-12 py-16 md:px-24 md:py-32 border border-goldDark/20 relative">
          
          {/* Animated Glowing Corners */}
          <div className="absolute -top-1 -left-1 w-10 h-10 border-t-2 border-l-2 border-goldLight animate-pulse" />
          <div className="absolute -bottom-1 -right-1 w-10 h-10 border-b-2 border-r-2 border-goldLight animate-pulse" />

          <motion.h1 
            initial={{ letterSpacing: "0.5em", opacity: 0 }}
            animate={{ letterSpacing: "-0.02em", opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="text-7xl md:text-[10rem] font-serif font-bold text-white leading-none"
          >
            Varikkan’s
          </motion.h1>
          
          <div className="flex items-center justify-center space-x-6 mt-4">
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-goldLight" />
            <p className="text-goldLight font-sans tracking-[0.8em] text-sm md:text-lg uppercase">
              Tea Company
            </p>
            <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-goldLight" />
          </div>

          <div className="mt-12 w-full text-center opacity-40 text-[10px] tracking-[0.4em] uppercase text-white font-sans">
            Est. 2026 — Landmark Building, Cherupuzha
          </div>
        </div>
      </motion.div>

      {/* Luxury Tagline */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-20 text-center relative z-10"
      >
        <p className="font-serif italic text-2xl md:text-4xl text-white/90">
          "Crafted with <span className="text-goldLight drop-shadow-[0_0_10px_rgba(212,175,55,0.5)]">Passion</span>, 
          Served with <span className="text-goldLight drop-shadow-[0_0_10px_rgba(212,175,55,0.5)]">Pride</span>."
        </p>
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: "80px" }}
          className="h-[2px] bg-goldLight mx-auto mt-6"
        />
      </motion.div>

      {/* Interactive Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 flex flex-col items-center opacity-40 cursor-pointer z-20"
        onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
      >
        <span className="text-[10px] tracking-widest uppercase mb-2 text-goldLight selection:bg-transparent">Explore</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-goldLight to-transparent" />
      </motion.div>
    </div>
  );
};

function App() {
  // ⚡ LINKING ENGINE: Shared Pre-Order Basket Reactive Arrays
  const [basket, setBasket] = useState([]);

  const addToBasket = (item) => {
    setBasket((prevBasket) => {
      // Check if item is already added to basket array layout
      const existing = prevBasket.find((b) => b._id === item._id);
      if (existing) {
        return prevBasket.map((b) => b._id === item._id ? { ...b, quantity: b.quantity + 1 } : b);
      }
      return [...prevBasket, { ...item, quantity: 1 }];
    });
  };

  const updateBasketQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromBasket(id);
      return;
    }
    setBasket((prevBasket) => prevBasket.map((b) => b._id === id ? { ...b, quantity: newQuantity } : b));
  };

  const removeFromBasket = (id) => {
    setBasket((prevBasket) => prevBasket.filter((b) => b._id !== id));
  };

  const clearBasket = () => setBasket([]);

  return (
    <Router>
      <div className="min-h-screen bg-black text-white pt-24 flex flex-col justify-between">
        
        {/* 1. Navbar gets the current basket content and management handlers */}
        <Navbar 
          basket={basket} 
          updateBasketQuantity={updateBasketQuantity} 
          removeFromBasket={removeFromBasket}
          clearBasket={clearBasket}
        />

        {/* Dynamic Route View Content Wrapper */}
        <div className="flex-grow w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            
            {/* 2. Menu path receives the action function so buttons can push new food data */}
            <Route path="/menu" element={<Menu addToBasket={addToBasket} />} />
            
            <Route path="/story" element={<Story />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/cookie-policy" element={<Legal />} />
            <Route path="/privacy-policy" element={<Legal />} />
            <Route path="/terms-of-service" element={<Legal />} /> 
          </Routes>
        </div>

        <Footer />
      </div>
    </Router>
  );
}

export default App;