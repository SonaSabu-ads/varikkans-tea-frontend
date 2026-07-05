import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Menu = ({ addToBasket }) => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    const fetchMenuData = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/menu');
        const data = await response.json();
        setMenuItems(data);
      } catch (err) {
        console.error("Error streaming menu dataset:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMenuData();
  }, []);

  const categories = ['All', ...new Set(menuItems.map(item => item.category))];

  const filteredItems = activeCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-4 md:px-12 relative overflow-hidden">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_20%,_rgba(212,175,55,0.06),_transparent_60%)]" />

      <div className="max-w-7xl mx-auto relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="mb-12" >
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white tracking-wide">The Collection</h1>
          <div className="flex items-center justify-center space-x-4 mt-4 opacity-60">
            <div className="h-[1px] w-12 bg-goldLight" />
            <p className="text-goldLight tracking-[0.3em] uppercase text-xs">Curated Flavours — Crafted with Passion</p>
            <div className="h-[1px] w-12 bg-goldLight" />
          </div>
        </motion.div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-16 max-w-3xl mx-auto">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-5 py-2 text-xs font-sans uppercase tracking-[0.2em] transition-all duration-300 border ${activeCategory === cat ? 'bg-gradient-to-r from-goldDark to-goldLight text-black border-goldLight font-semibold' : 'bg-transparent text-white/60 border-white/10 hover:border-goldLight/40'}`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Items Grid Loop */}
        {loading ? (
          <p className="text-white/40 tracking-widest uppercase text-xs font-sans animate-pulse">Streaming Luxury Assets...</p>
        ) : filteredItems.length === 0 ? (
          <p className="text-white/30 tracking-widest italic font-serif text-lg mt-12">No creations found in this branch.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {filteredItems.map((item) => (
              <motion.div layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} key={item._id} className="bg-zinc-950/60 border border-goldDark/10 hover:border-goldLight/30 group overflow-hidden flex flex-col justify-between transition-all duration-500 rounded-sm" >
                
                <div className="w-full h-64 overflow-hidden bg-zinc-900 relative">
                  {item.image ? (
                    <img src={item.image.startsWith('http') ? item.image : `http://localhost:5000${item.image}`} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 grayscale-[15%] group-hover:grayscale-0" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white/10 font-serif italic text-xs">Varikkan's Frame</div>
                  )}
                  <div className="absolute top-4 right-4 bg-black/85 border border-goldLight/20 text-goldLight text-xs font-sans tracking-widest px-3 py-1">
                    ₹{item.price}
                  </div>
                </div>

                <div className="p-6 text-left flex flex-col justify-between flex-grow">
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.25em] text-goldLight mb-1.5 block font-medium">{item.category}</span>
                    <h3 className="text-lg font-serif font-bold text-white group-hover:text-goldLight transition-colors tracking-wide mb-2">{item.name}</h3>
                    <p className="text-white/50 text-xs font-sans tracking-wide leading-relaxed line-clamp-2 mb-4">{item.description}</p>
                  </div>

                  {/* ⚡ Dynamic Add to Basket CTA Action */}
                  <button 
                    onClick={() => addToBasket && addToBasket(item)}
                    className="w-full py-2.5 bg-zinc-900 hover:bg-goldLight border border-white/5 hover:border-goldLight text-white hover:text-black text-[10px] font-sans font-bold tracking-[0.15em] uppercase transition-all duration-300"
                  >
                    + Add to Pre-Order
                  </button>
                </div>

              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;