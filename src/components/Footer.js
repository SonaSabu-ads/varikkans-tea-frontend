import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaWhatsapp, FaInstagram, FaTimes, FaShieldAlt, FaCookieBite, FaGavel } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const Footer = () => {
  // States to manage which legal document is currently active in our overlay viewer
  const [activePolicy, setActivePolicy] = useState(null);

  // Policy text object content data structure
  const policyContent = {
    'cookie-policy': {
      title: 'Cookie Policy',
      icon: <FaCookieBite className="text-goldLight text-3xl mb-2" />,
      text: "Varikkan's Tea Company uses essential cookies to ensure optimization of your pre-order sessions and keep administrative portals securely authenticated. We do not engage in third-party cross-site advertising or track data profiles across external platforms. By continuing to explore our gourmet menu offerings, you consent to our basic locally structured session storage strategies."
    },
    'privacy-policy': {
      title: 'Privacy Policy',
      icon: <FaShieldAlt className="text-goldLight text-3xl mb-2" />,
      text: "Your digital privacy is fully guarded at Varikkan's. Any operational data collected during your pre-order dispatch or feedback messaging logs (including your phone number, time configurations, and special dining instructions) is strictly utilized to process kitchen preparation logistics. Your contact coordinates are never sold, leased, or distributed to third-party verification networks."
    },
    'terms-of-service': {
      title: 'Terms of Service',
      icon: <FaGavel className="text-goldLight text-3xl mb-2" />,
      text: "By utilizing the Varikkan's Tea Company platform, you establish an intent to honor pre-ordered culinary configurations at our Landmark Building location in Cherupuzha. All prices listed inside the live database workspace are handled in INR. Administrative workflows reserve the authority to update, adjust, or remove particular delicacy configurations based on raw ingredient market availability parameters."
    }
  };

  const handleOpenPolicy = (e, targetKey) => {
    e.preventDefault(); // Intercepts standard route changes to load the overlay modal view
    setActivePolicy(targetKey);
  };

  return (
    <footer className="relative bg-black border-t border-goldDark/20 pt-20 pb-8 px-6 md:px-16 overflow-hidden z-10">
      {/* Subtle Background Radial Shadow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-goldLight/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16 relative z-10">
        
        {/* Brand Description Column */}
        <div className="md:col-span-2 space-y-6">
          <h3 className="text-2xl font-serif font-bold tracking-[0.2em] text-goldLight uppercase">
            Varikkan's Tea Company
          </h3>
          <p className="text-white/60 text-sm font-sans leading-relaxed max-w-md italic">
            "A refined multi-cuisine experience by VARIKKAN'S, where global flavours meet 
            timeless elegance. Crafted with passion, inspired by cultures, and served with pride."
          </p>
          
          {/* Advanced Luxury Social Links */}
          <div className="flex space-x-4 pt-2">
            <a 
              href="https://wa.me/919656927766" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-3 bg-zinc-900 border border-white/10 rounded-full text-white/70 hover:text-goldLight hover:border-goldLight hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] transition-all duration-300"
            >
              <FaWhatsapp className="text-xl" />
            </a>
            <a 
              href="https://instagram.com/varikkansteacompany" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-3 bg-zinc-900 border border-white/10 rounded-full text-white/70 hover:text-goldLight hover:border-goldLight hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] transition-all duration-300"
            >
              <FaInstagram className="text-xl" />
            </a>
          </div>
        </div>

        {/* Explore Links Column */}
        <div className="space-y-6">
          <h4 className="text-xs font-sans font-bold tracking-[0.4em] text-goldLight uppercase opacity-80">
            Explore
          </h4>
          <ul className="space-y-4 text-sm">
            {[
              { name: 'Home', path: '/' },
              { name: "Today's Menu", path: '/menu' },
              { name: 'Our Story', path: '/story' },
              { name: 'Contact', path: '/contact' }
            ].map((link) => (
              <li key={link.name}>
                <Link 
                  to={link.path} 
                  className="text-white/50 hover:text-goldLight transition-all duration-300 transform hover:translate-x-1 inline-block"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal Links Column — Intercepted to trigger responsive modals seamlessly */}
        <div className="space-y-6">
          <h4 className="text-xs font-sans font-bold tracking-[0.4em] text-goldLight uppercase opacity-80">
            Legal
          </h4>
          <ul className="space-y-4 text-sm">
            {[
              { name: 'Cookie Policy', key: 'cookie-policy' },
              { name: 'Privacy Policy', key: 'privacy-policy' },
              { name: 'Terms of Service', key: 'terms-of-service' }
            ].map((policy) => (
              <li key={policy.key}>
                <button 
                  onClick={(e) => handleOpenPolicy(e, policy.key)}
                  className="text-white/50 hover:text-goldLight transition-all duration-300 transform hover:translate-x-1 text-left bg-transparent border-0 p-0 font-sans cursor-pointer focus:outline-none"
                >
                  {policy.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Divider */}
      <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-goldDark/30 to-transparent my-8" />

      {/* Bottom Copyright & Administration Access */}
      <div className="text-center space-y-4 relative z-10 text-white/40 text-xs font-sans tracking-wide">
        <p>© 2026 Varikkan's Tea Company. All rights reserved. Cherupuzha</p>
        <div>
          <Link 
            to="/admin" 
            className="inline-block text-[10px] tracking-[0.3em] uppercase text-goldLight/60 hover:text-goldLight hover:shadow-[0_0_8px_#d4af37] border border-goldDark/20 hover:border-goldLight px-4 py-1.5 rounded transition-all duration-300"
          >
            Staff Login
          </Link>
        </div>
      </div>

      {/* 🚀 PREMIUM ANIMATED LEGAL MODAL ENGINE OVERLAY */}
      <AnimatePresence>
        {activePolicy && (
          <>
            {/* Backdrop Layer */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActivePolicy(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 cursor-pointer"
            >
              {/* Modal Container */}
              <motion.div 
                initial={{ scale: 0.95, y: 15, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.95, y: 15, opacity: 0 }}
                transition={{ type: 'spring', duration: 0.5 }}
                onClick={(e) => e.stopPropagation()} // Halts closing when clicking directly inside the content window
                className="bg-zinc-950 border border-goldDark/30 w-full max-w-lg p-6 md:p-8 rounded-sm relative text-white cursor-default shadow-2xl flex flex-col items-center"
              >
                {/* Close Button Anchor */}
                <button 
                  onClick={() => setActivePolicy(null)}
                  className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors p-1.5 border border-white/5 hover:border-white/10 rounded-sm"
                >
                  <FaTimes className="text-sm" />
                </button>

                {/* Content Layout Parser */}
                {policyContent[activePolicy].icon}
                <h3 className="text-xl font-serif font-bold tracking-wider text-goldLight uppercase mb-2 mt-1">
                  {policyContent[activePolicy].title}
                </h3>
                <p className="text-[10px] tracking-widest text-white/30 uppercase mb-5 font-sans">
                  Varikkan's Compliance Framework
                </p>
                <div className="h-[1px] w-12 bg-goldLight/20 mb-6" />
                <p className="text-white/70 text-xs font-sans leading-relaxed text-center max-w-md antialiased px-2">
                  {policyContent[activePolicy].text}
                </p>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </footer>
  );
};

export default Footer;