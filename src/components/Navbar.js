import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaShoppingBag, FaTimes, FaUtensils, FaMotorcycle, FaCheckCircle, FaWhatsapp, FaTrash } from 'react-icons/fa';

const Navbar = ({ basket = [], updateBasketQuantity, removeFromBasket, clearBasket }) => {
  const location = useLocation();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [orderType, setOrderType] = useState('dinein');
  const [checkoutStep, setCheckoutStep] = useState('details'); // 'details' | 'verify' | 'success'
  const [phone, setPhone] = useState('');
  const [timeSlot, setTimeSlot] = useState('12:00');
  const [timePeriod, setTimePeriod] = useState('PM'); // 🕒 Clean AM/PM state tracker
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigationLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Our Story', path: '/story' },
    { name: 'Contact', path: '/contact' }
  ];

  const totalAmount = basket.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const totalItemsCount = basket.reduce((acc, item) => acc + item.quantity, 0);

  const handleResetAndClose = () => {
    setIsDrawerOpen(false);
    setTimeout(() => {
      setCheckoutStep('details');
      setPhone('');
      setNotes('');
    }, 400);
  };

  const handleFinalCheckout = async () => {
    if (!phone || isSubmitting) return;
    setIsSubmitting(true);

    const cleanFormattedTime = `${timeSlot} ${timePeriod}`; // Combines time selection safely into AM/PM string

    const orderPayload = {
      items: basket.map(item => ({
        menuItem: item._id,
        name: item.name,
        price: item.price,
        quantity: item.quantity
      })),
      orderType: orderType,
      timeSlot: cleanFormattedTime,
      notes: notes,
      phone: phone,
      totalAmount: totalAmount
    };

    try {
      const response = await fetch('http://localhost:5000/api/orders/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload)
      });

      const data = await response.json();

      if (data.success) {
        setCheckoutStep('success');

        // 💬 AUTOMATIC WHATSAPP ALERT ROUTER
        const itemsSummary = basket.map(i => `• ${i.name} (x${i.quantity})`).join('\n');
        const whatsappMessage = encodeURIComponent(
          `🌟 *NEW PRE-ORDER PLACED* 🌟\n\n` +
          `📞 *Phone:* ${phone}\n` +
          `🍽️ *Type:* ${orderType.toUpperCase()}\n` +
          `🕒 *Time:* ${cleanFormattedTime}\n` +
          `📝 *Notes:* ${notes || 'None'}\n\n` +
          `📦 *Items Ordered:*\n${itemsSummary}\n\n` +
          `💰 *Total Amount:* ₹${totalAmount}`
        );
        
        // Automatically redirects and pings Varikkan's business desk link
        window.open(`https://wa.me/919656927766?text=${whatsappMessage}`, '_blank');

        if (clearBasket) clearBasket();
      } else {
        alert(data.message || 'Transmission failed.');
      }
    } catch (err) {
      console.error("Order submission execution failed:", err);
      alert("Could not reach backend channel pipeline.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-40 bg-black/80 backdrop-blur-md border-b border-goldDark/20 px-6 py-4 md:px-12 flex items-center justify-between">
        <Link to="/" className="flex flex-col text-left group select-none">
          <span className="text-2xl font-serif font-bold text-goldLight tracking-[0.2em] uppercase transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(212,175,55,0.4)]">
            Varikkan’s
          </span>
          <span className="text-[9px] font-sans tracking-[0.35em] text-white/50 uppercase mt-0.5">
            Tea Co. — Family Restaurant
          </span>
        </Link>

        <div className="hidden md:flex items-center space-x-10">
          {navigationLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`text-xs font-sans uppercase tracking-[0.2em] transition-all duration-300 relative py-1 ${
                  isActive ? 'text-white font-medium' : 'text-white/60 hover:text-white'
                }`}
              >
                {link.name}
                {isActive && (
                  <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-goldDark via-goldLight to-goldDark" />
                )}
              </Link>
            );
          })}
        </div>

        <div>
          <button 
            onClick={() => setIsDrawerOpen(true)}
            className="bg-gradient-to-r from-goldDark via-goldLight to-goldDark text-black font-sans text-[11px] font-bold tracking-[0.15em] uppercase px-5 py-2.5 rounded-sm flex items-center space-x-2 relative transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(212,175,55,0.15)]"
          >
            <FaShoppingBag className="text-xs mb-0.5" />
            <span>Basket</span>
            {totalItemsCount > 0 && (
              <span className="bg-black text-goldLight text-[9px] px-1.5 py-0.5 rounded-full font-sans font-bold ml-1 border border-goldLight/30 animate-pulse">
                {totalItemsCount}
              </span>
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isDrawerOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleResetAndClose}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 cursor-pointer"
            />

            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-zinc-950 border-l border-goldDark/20 z-50 p-6 md:p-8 shadow-2xl text-white flex flex-col justify-between overflow-hidden"
            >
              <div className="overflow-y-auto max-h-[80vh] pr-1 custom-scrollbar">
                
                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                  <div>
                    <h3 className="text-lg font-serif font-bold tracking-wider text-goldLight uppercase">Your Order Session</h3>
                    <p className="text-[9px] uppercase tracking-widest text-white/40 mt-0.5">Varikkan's Concierge Service</p>
                  </div>
                  <button onClick={handleResetAndClose} className="text-white/40 hover:text-white transition-colors p-2 border border-white/5 hover:border-white/20 rounded-sm">
                    <FaTimes />
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  {checkoutStep === 'details' && (
                    <motion.div key="details" className="space-y-6">
                      <div>
                        <label className="block text-[10px] tracking-widest text-white/40 uppercase mb-3 font-sans">Selected Delicacies</label>
                        {basket.length === 0 ? (
                          <div className="border border-white/5 bg-black/40 p-6 text-center rounded-sm">
                            <p className="text-xs font-serif text-white/50 italic">Your pre-order basket is currently empty.</p>
                          </div>
                        ) : (
                          <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                            {basket.map((item) => (
                              <div key={item._id} className="flex items-center justify-between bg-zinc-900/60 p-3 border border-white/5 rounded-xs">
                                <div className="text-left max-w-[60%]">
                                  <h4 className="text-xs font-serif font-bold text-white tracking-wide truncate">{item.name}</h4>
                                  <p className="text-[10px] text-goldLight mt-0.5 font-medium">₹{item.price}</p>
                                </div>
                                <div className="flex items-center space-x-3 font-sans">
                                  <div className="flex items-center border border-white/10 bg-black rounded-xs">
                                    <button type="button" onClick={() => updateBasketQuantity(item._id, item.quantity - 1)} className="px-2 py-0.5 text-white/50 hover:text-white text-xs">-</button>
                                    <span className="px-2 text-[11px] font-bold text-white">{item.quantity}</span>
                                    <button type="button" onClick={() => updateBasketQuantity(item._id, item.quantity + 1)} className="px-2 py-0.5 text-white/50 hover:text-white text-xs">+</button>
                                  </div>
                                  <button type="button" onClick={() => removeFromBasket(item._id)} className="text-white/30 hover:text-red-400 transition-colors text-xs p-1"><FaTrash /></button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {basket.length > 0 && (
                        <>
                          <div>
                            <label className="block text-[10px] tracking-widest text-white/40 uppercase mb-2.5 font-sans">Dining Configuration</label>
                            <div className="grid grid-cols-3 gap-1.5 p-1 bg-black border border-white/5 rounded-sm">
                              {['dinein', 'takeaway', 'delivery'].map((mode) => (
                                <button 
                                  key={mode} type="button" onClick={() => setOrderType(mode)} 
                                  className={`py-1.5 text-[9px] uppercase tracking-wider font-semibold flex flex-col items-center gap-1 transition-all rounded-xs ${orderType === mode ? 'bg-gradient-to-r from-goldDark to-goldLight text-black font-bold' : 'text-white/60'}`}
                                >
                                  {mode === 'dinein' && <FaUtensils />}
                                  {mode === 'takeaway' && <FaShoppingBag />}
                                  {mode === 'delivery' && <FaMotorcycle />}
                                  {mode === 'dinein' ? 'Dine-In' : mode === 'takeaway' ? 'Takeaway' : 'Delivery'}
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* 🕒 FIXED TIME SELECTOR DESIGN WITH EXPLICIT AM/PM DROPDOWNS */}
                          <div className="grid grid-cols-3 gap-2 font-sans">
                            <div className="col-span-2">
                              <label className="block text-[10px] tracking-widest text-white/40 uppercase mb-1.5">Time Slot</label>
                              <input 
                                type="text" 
                                placeholder="e.g. 05:30, 08:15"
                                value={timeSlot}
                                onChange={(e) => setTimeSlot(e.target.value)}
                                className="w-full bg-black border border-white/10 px-3 py-2 text-xs text-white tracking-widest focus:outline-none focus:border-goldLight placeholder:text-white/20" 
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] tracking-widest text-white/40 uppercase mb-1.5">Period</label>
                              <select 
                                value={timePeriod} 
                                onChange={(e) => setTimePeriod(e.target.value)}
                                className="w-full bg-black border border-white/10 px-2 py-2 text-xs text-white focus:outline-none focus:border-goldLight h-[34px]"
                              >
                                <option value="AM">AM</option>
                                <option value="PM">PM</option>
                              </select>
                            </div>
                          </div>

                          <div className="w-full font-sans">
                            <label className="block text-[10px] tracking-widest text-white/40 uppercase mb-1.5">Special Instructions</label>
                            <input 
                              type="text" placeholder="Allergies, packaging preferences..." value={notes}
                              onChange={(e) => setNotes(e.target.value)}
                              className="w-full bg-black border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-goldLight placeholder:text-white/20" 
                            />
                          </div>
                        </>
                      )}
                    </motion.div>
                  )}

                  {checkoutStep === 'verify' && (
                    <motion.div key="verify" className="space-y-5 font-sans">
                      <div className="bg-goldDark/5 border border-goldLight/20 p-4 text-center rounded-sm">
                        <p className="text-xs text-white/80 leading-relaxed">Confirm order dispatch to transmit items data directly to our active database storage system cluster.</p>
                      </div>
                      <div>
                        <label className="block text-[10px] tracking-widest text-goldLight uppercase mb-2">WhatsApp Number</label>
                        <div className="relative flex items-center">
                          <FaWhatsapp className="absolute left-4 text-emerald-500 text-base" />
                          <input 
                            type="tel" required placeholder="XXXXXXXXXX" value={phone} 
                            onChange={(e) => setPhone(e.target.value)} 
                            className="w-full bg-black border border-white/10 pl-11 pr-4 py-2.5 text-sm focus:outline-none focus:border-goldLight text-white tracking-widest" 
                          />
                        </div>
                      </div>
                      <button 
                        type="button" onClick={handleFinalCheckout} disabled={!phone || isSubmitting} 
                        className={`w-full py-3 text-center text-xs font-bold uppercase tracking-widest transition-all ${phone && !isSubmitting ? 'bg-gradient-to-r from-emerald-600 to-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.2)]' : 'bg-zinc-900 text-white/20 cursor-not-allowed'}`}
                      >
                        {isSubmitting ? 'Transmitting...' : 'Confirm Order Dispatch'}
                      </button>
                      <button type="button" onClick={() => setCheckoutStep('details')} className="w-full text-center text-[10px] uppercase tracking-widest text-white/40 hover:text-white/80">← Back to Basket</button>
                    </motion.div>
                  )}

                  {checkoutStep === 'success' && (
                    <motion.div key="success" className="text-center py-12 space-y-6 font-sans">
                      <FaCheckCircle className="text-5xl text-goldLight mx-auto drop-shadow-[0_0_12px_rgba(212,175,55,0.4)]" />
                      <div className="space-y-1.5">
                        <h4 className="text-lg font-serif text-white uppercase tracking-wider">Kitchen Synchronized</h4>
                        <p className="text-xs text-white/50 max-w-xs mx-auto leading-relaxed">Your order is saved! Check your WhatsApp window to complete message logging directly with our coordinators.</p>
                      </div>
                      <button type="button" onClick={handleResetAndClose} className="w-full py-3 border border-white/10 text-white text-[10px] uppercase tracking-widest bg-zinc-900/50 hover:border-goldLight transition-all">Return to Explorer</button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {checkoutStep === 'details' && basket.length > 0 && (
                <div className="border-t border-white/10 pt-4 mt-4 bg-zinc-950">
                  <div className="flex items-center justify-between mb-4 px-1">
                    <span className="text-xs font-sans uppercase tracking-widest text-white/40">Estimated Subtotal</span>
                    <span className="text-lg font-serif font-bold text-goldLight">₹{totalAmount}</span>
                  </div>
                  <button 
                    type="button" onClick={() => setCheckoutStep('verify')} 
                    className="w-full py-3.5 bg-gradient-to-r from-goldDark via-goldLight to-goldDark text-black text-xs font-bold tracking-[0.2em] uppercase transition-all shadow-[0_4px_15px_rgba(212,175,55,0.15)]"
                  >
                    Proceed to Verification
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;