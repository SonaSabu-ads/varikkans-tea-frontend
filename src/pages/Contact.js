import React from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';

const Contact = () => {
  const contactDetails = [
    {
      id: 1,
      icon: <FaMapMarkerAlt className="text-3xl text-goldLight mb-6 mx-auto drop-shadow-[0_0_8px_rgba(212,175,55,0.5)]" />,
      title: "Location",
      info1: "Landmark Building",
      info2: "Cherupuzha, Kerala",
    },
    {
      id: 2,
      icon: <FaPhoneAlt className="text-3xl text-goldLight mb-6 mx-auto drop-shadow-[0_0_8px_rgba(212,175,55,0.5)]" />,
      title: "Reservations",
      info1: "+91 9656927766",
      info2: "Available 10:00 AM - 10:00 PM",
    },
    {
      id: 3,
      icon: <FaEnvelope className="text-3xl text-goldLight mb-6 mx-auto drop-shadow-[0_0_8px_rgba(212,175,55,0.5)]" />,
      title: "Enquiries",
      info1: "info@varikkans.com",
      info2: "varikkans@gmail.com",
    }
  ];

  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-6 relative overflow-hidden flex flex-col items-center">
      
      {/* Background Luxury Glow */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_40%,_rgba(212,175,55,0.08),_transparent_60%)]" />

      <div className="relative z-10 w-full max-w-5xl mx-auto text-center">
        
        {/* Page Header */}
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-5xl font-serif font-bold tracking-widest text-goldLight uppercase mb-4"
        >
          Contact
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-white/60 font-sans tracking-[0.2em] uppercase text-[10px] md:text-xs mb-16"
        >
          We'd love to hear from you. Book a table or give feedback.
        </motion.p>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {contactDetails.map((detail, index) => (
            <motion.div 
              key={detail.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-zinc-900/40 backdrop-blur-sm border border-goldDark/20 p-12 hover:border-goldLight/80 transition-all duration-500 hover:-translate-y-2 group relative overflow-hidden"
            >
              {/* Subtle hover accent inside the card */}
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-goldLight/0 group-hover:via-goldLight/50 to-transparent transition-all duration-500" />
              
              <div className="group-hover:scale-110 transition-transform duration-500">
                {detail.icon}
              </div>
              
              <h3 className="text-white font-serif text-lg mb-6 tracking-[0.3em] uppercase">{detail.title}</h3>
              
              <div className="space-y-2">
                <p className="text-white/80 font-sans tracking-wide text-sm">{detail.info1}</p>
                <p className="text-white/50 font-sans tracking-wide text-sm">{detail.info2}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Contact;