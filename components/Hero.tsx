
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COLORS } from '../constants';

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1541339907198-e08759dfc3ef?auto=format&fit=crop&q=80&w=2000',
  'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=2000',
  'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=2000'
];

const Hero: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const baseTransition = {
    duration: 1.8,
    ease: [0.22, 1, 0.36, 1]
  };

  return (
    <div className="relative min-h-[100vh] lg:min-h-screen flex flex-col lg:flex-row items-center pt-24 lg:pt-0 px-6 sm:px-12 lg:px-16 overflow-hidden bg-[#F8FAFC]">
      
      {/* Left Text Block */}
      <div className="w-full lg:w-1/4 z-10 text-center lg:text-left mb-12 lg:mb-0">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold mb-4" style={{ color: COLORS.gold }}>Academic Excellence Since 1998</h4>
          <h1 className="text-5xl sm:text-6xl xl:text-7xl font-light leading-[1.1] mb-8 tracking-tight" style={{ color: COLORS.slateDark }}>
            Vidisha <br /> 
            <span className="font-bold" style={{ color: COLORS.royalSkyBlue }}>Junior College</span>
          </h1>
          <p className="text-slate-500 text-sm md:text-base font-light tracking-wide max-w-sm mx-auto lg:mx-0 leading-relaxed">
            A premium sanctuary of higher learning designed for India's most ambitious students, blending tradition with modern innovation.
          </p>
        </motion.div>
      </div>

      {/* Center Asymmetrical Slider Viewport */}
      <div className="flex-1 relative w-full h-[45vh] sm:h-[55vh] lg:h-[70vh] flex justify-center items-center px-4">
        <div className="relative w-full h-full clip-trapezoid overflow-hidden bg-white shadow-2xl border-x-4" style={{ borderLeftColor: COLORS.gold, borderRightColor: COLORS.royalSkyBlue }}>
          
          {/* Shadow Trail 2 (Deep Trail) */}
          <motion.div 
            className="absolute inset-0 flex h-full pointer-events-none opacity-[0.05] scale-[1.02] blur-md"
            animate={{ x: `-${current * 100}%` }}
            transition={{ ...baseTransition, delay: 0.15 }}
          >
            {HERO_IMAGES.map((img, idx) => (
              <div key={`trail2-${idx}`} className="flex-shrink-0 w-full h-full bg-slate-900">
                <img src={img} className="w-full h-full object-cover grayscale opacity-50" alt="" />
              </div>
            ))}
          </motion.div>

          {/* Shadow Trail 1 (Subtle Ghosting) */}
          <motion.div 
            className="absolute inset-0 flex h-full pointer-events-none opacity-[0.15] scale-[1.01]"
            animate={{ x: `-${current * 100}%` }}
            transition={{ ...baseTransition, delay: 0.08 }}
          >
            {HERO_IMAGES.map((img, idx) => (
              <div key={`trail1-${idx}`} className="flex-shrink-0 w-full h-full">
                <img src={img} className="w-full h-full object-cover grayscale opacity-60" alt="" />
              </div>
            ))}
          </motion.div>

          {/* Main Content Strip (Side-by-side horizontal reel) */}
          <motion.div 
            className="flex h-full"
            animate={{ x: `-${current * 100}%` }}
            transition={baseTransition}
          >
            {HERO_IMAGES.map((img, idx) => (
              <div key={`main-${idx}`} className="flex-shrink-0 w-full h-full relative group">
                <img
                  src={img}
                  className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-1000"
                  alt={`Campus view ${idx + 1}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent opacity-60 pointer-events-none" />
              </div>
            ))}
          </motion.div>

        </div>
      </div>

      {/* Right/Bottom Slider Controls */}
      <div className="w-full lg:w-auto flex lg:flex-col items-center justify-center space-x-6 lg:space-x-0 lg:space-y-10 z-10 py-12 lg:pl-12">
        <div className="flex lg:flex-col space-x-4 lg:space-x-0 lg:space-y-6">
          {HERO_IMAGES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className="group relative flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full border transition-all duration-700"
              style={{ borderColor: current === idx ? COLORS.royalSkyBlue : COLORS.silver }}
            >
              <span className={`text-[9px] font-bold transition-colors duration-500`} style={{ color: current === idx ? COLORS.royalSkyBlue : COLORS.silver }}>
                0{idx + 1}
              </span>
              {current === idx && (
                <motion.div
                  layoutId="activeCircle"
                  className="absolute inset-0 border-[2px] rounded-full"
                  style={{ borderColor: COLORS.gold }}
                  transition={{ type: 'spring', stiffness: 150, damping: 25 }}
                />
              )}
            </button>
          ))}
        </div>
        <div className="hidden lg:block h-32 w-[1px]" style={{ backgroundColor: COLORS.silver }} />
      </div>

      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#E2E8F0]/10 -z-10 blur-3xl opacity-30" />
      <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] rounded-full border border-slate-100/50 -z-10" />
    </div>
  );
};

export default Hero;
