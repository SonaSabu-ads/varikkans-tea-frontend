import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaShieldAlt, FaCookieBite, FaGavel, FaBalanceScale } from 'react-icons/fa';

const Legal = () => {
  // Automatically scroll to top when page is navigated to
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const sections = [
    {
      id: 'privacy',
      title: 'Privacy Policy',
      icon: <FaShieldAlt className="text-goldLight text-xl" />,
      subtitle: 'Data Preservation Protocols',
      content: "Your digital privacy is fully guarded at Varikkan's. Any operational data collected during your pre-order dispatch, kitchen booking allocations, or feedback messaging logs (including your phone number, designated timing configurations, and special dining instructions) is strictly utilized to process kitchen preparation logistics. Your contact coordinates are never sold, leased, or distributed to third-party marketing networks or external tracking applications."
    },
    {
      id: 'cookies',
      title: 'Cookie Policy',
      icon: <FaCookieBite className="text-goldLight text-xl" />,
      subtitle: 'Session Optimization Storage',
      content: "Varikkan's Tea Company uses essential, lightweight local storage cookies to ensure optimization of your active pre-order baskets, preserve cart state stability, and keep our staff administrative portals securely authenticated. We do not engage in third-party cross-site advertising cookie trackers. By continuing to explore our gourmet menu offerings, you consent to our basic locally structured session tracking strategies."
    },
    {
      id: 'terms',
      title: 'Terms of Service',
      icon: <FaGavel className="text-goldLight text-xl" />,
      subtitle: 'Culinary Service Agreement',
      content: "By utilizing the Varikkan's Tea Company platform, you establish a direct intent to honor pre-ordered culinary configurations at our Landmark Building location in Cherupuzha. All prices listed inside our live database workspace are handled in INR. Administrative workflows reserve the explicit authority to update, adjust, or dynamically remove particular delicacy configurations based on raw ingredient market availability parameters."
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-32 pb-20 px-6 md:px-12 max-w-5xl mx-auto font-sans text-left relative overflow-hidden">
      {/* Subtle Background Radial Glow */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-goldLight/[0.03] rounded-full blur-[120px] pointer-events-none" />

      {/* Page Header */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16 relative z-10"
      >
        <FaBalanceScale className="text-goldLight text-4xl mx-auto mb-4 drop-shadow-[0_0_10px_rgba(212,175,55,0.3)]" />
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-goldLight tracking-[0.2em] uppercase">
          Legal Framework
        </h1>
        <p className="text-[10px] tracking-[0.35em] text-white/40 uppercase mt-2">
          Compliance, Governance & Safeguard Policies
        </p>
        <div className="h-[1px] w-16 bg-gradient-to-r from-transparent via-goldLight/40 to-transparent mx-auto mt-6" />
      </motion.div>

      {/* Legal Content Layout Grid */}
      <div className="space-y-12 relative z-10">
        {sections.map((section, idx) => (
          <motion.section
            key={section.id}
            initial={{ opacity: 0, x: idx % 2 === 0 ? -15 : 15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="border border-goldDark/20 bg-zinc-950/40 p-6 md:p-8 rounded-sm relative group hover:border-goldLight/30 transition-colors duration-300"
          >
            {/* Structural Deco Elements */}
            <div className="absolute top-0 left-0 w-4 h-[1px] bg-goldLight/30 group-hover:bg-goldLight transition-colors" />
            <div className="absolute top-0 left-0 w-[1px] h-4 bg-goldLight/30 group-hover:bg-goldLight transition-colors" />

            {/* Title Section */}
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-zinc-900 border border-white/5 rounded-xs">
                {section.icon}
              </div>
              <div>
                <h2 className="text-lg font-serif font-bold tracking-wider text-goldLight uppercase">
                  {section.title}
                </h2>
                <p className="text-[9px] uppercase tracking-widest text-white/30 font-sans mt-0.5">
                  {section.subtitle}
                </p>
              </div>
            </div>

            {/* Paragraph Text */}
            <p className="text-white/70 text-xs md:text-sm leading-relaxed font-sans antialiased pl-1 md:pl-12">
              {section.content}
            </p>
          </motion.section>
        ))}
      </div>

      {/* Footer Note */}
      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center text-[10px] tracking-widest text-white/30 uppercase mt-16 font-sans"
      >
        Last Updated: July 2026 • Varikkan's Legal Operations Council
      </motion.p>
    </div>
  );
};

export default Legal;