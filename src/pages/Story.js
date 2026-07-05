import React from 'react';
import { motion } from 'framer-motion';

const Story = () => {
  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-6 relative overflow-hidden flex flex-col items-center">
      
      {/* 1. Dynamic Background Spotlight */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_30%,_rgba(212,175,55,0.08),_transparent_60%)]" />

      {/* 2. Floating Cinematic Glow */}
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-goldLight/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-3xl mx-auto">
        
        {/* Page Header */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-4xl md:text-5xl font-serif font-bold tracking-widest text-goldLight uppercase"
          >
            Our Story
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: "80px" }}
            transition={{ duration: 1, delay: 0.3 }}
            className="h-[2px] bg-goldLight mx-auto mt-4"
          />
        </div>

        {/* Narrative Content */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="space-y-8 text-white/80 font-sans leading-relaxed text-base md:text-lg tracking-wide"
        >
          <p className="font-serif italic text-white text-xl border-l-2 border-goldLight/50 pl-4 my-6">
            Started in 2026, VARIKKAN’S TEA COMPANY was born from family, legacy, and a dream.
          </p>

          <p>
            “Varikkans” is not just a name. It carries the pride of the <span className="text-goldLight font-medium">Varikkaplanthadathil family</span>. 
            This restaurant is the first venture of our family, built not just with ambition, but with the warmth 
            and values we grew up with.
          </p>

          <p>
            Though we carry the title “Tea Company,” our story goes far beyond tea. We are a premium multi-cuisine 
            restaurant designed to bring together global flavours with Kerala’s heartfelt hospitality.
          </p>

          <p>
            At VARIKKAN’S, every dish is prepared with care, every detail is thoughtfully curated, and every guest 
            is welcomed like family. We believe that dining should be comforting, refined, and memorable — a beautiful 
            blend of luxury and belonging.
          </p>

          {/* Elegant Sign-off */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="pt-8 text-center"
          >
            <p className="text-goldLight font-serif font-bold tracking-[0.3em] uppercase text-sm md:text-base">
              Welcome to VARIKKAN’S TEA COMPANY
            </p>
          </motion.div>
        </motion.div>

      </div>
    </div>
  );
};

export default Story;