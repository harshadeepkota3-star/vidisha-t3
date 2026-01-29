
import React from 'react';
import { motion } from 'framer-motion';
import { COLORS } from '../constants';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">
      <div>
        <h2 className="text-3xl sm:text-4xl font-light mb-8 lg:mb-12 tracking-tight" style={{ color: COLORS.slateDark }}>
          Institutional <span className="font-bold" style={{ color: COLORS.royalSkyBlue }}>Vision</span>
        </h2>
        <div className="space-y-6 text-slate-600 leading-relaxed font-light text-base md:text-lg">
          <p>
            Vidisha Junior College stands as a beacon of academic excellence in India, offering a transformative educational experience for students in their crucial 11th and 12th standard years.
          </p>
          <p>
            Our vision is to cultivate an environment where intellectual curiosity meets discipline, preparing students not just for competitive exams like JEE, NEET, and CA Foundation, but for a lifetime of ethical leadership.
          </p>
          <div className="pt-8 grid grid-cols-2 gap-8 md:gap-12">
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold mb-2" style={{ color: COLORS.silver }}>Established</h4>
              <p className="text-xl md:text-2xl font-light" style={{ color: COLORS.royalSkyBlue }}>1998</p>
            </div>
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold mb-2" style={{ color: COLORS.silver }}>Faculty Ratio</h4>
              <p className="text-xl md:text-2xl font-light" style={{ color: COLORS.royalSkyBlue }}>1:15</p>
            </div>
          </div>
        </div>
      </div>

      <motion.div 
        whileHover={{ y: -10 }}
        className="bg-white p-8 md:p-12 border border-slate-100 shadow-sm relative group"
        style={{ borderLeft: `4px solid ${COLORS.gold}` }}
      >
        <div 
          className="absolute top-0 right-0 w-24 h-24 -z-10 translate-x-3 -translate-y-3 opacity-5 group-hover:opacity-10 transition-opacity" 
          style={{ backgroundColor: COLORS.royalSkyBlue }}
        />
        <img 
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" 
          alt="Principal" 
          className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover mb-8 grayscale hover:grayscale-0 transition-all duration-700"
          style={{ border: `2px solid ${COLORS.silver}` }}
        />
        <h3 className="text-lg md:text-xl font-medium mb-4 italic leading-snug" style={{ color: COLORS.slateDark }}>"Education is the most powerful weapon which you can use to change the world."</h3>
        <p className="text-slate-500 font-light leading-relaxed mb-8 text-sm md:text-base">
          At Vidisha, we don't just teach subjects; we inspire minds. Our commitment to holistic development ensures every student finds their unique path to success.
        </p>
        <div>
          <h4 className="font-bold uppercase tracking-wider text-xs" style={{ color: COLORS.royalSkyBlue }}>Dr. Arvind Sharma</h4>
          <p className="text-[10px] uppercase tracking-widest mt-1 font-medium" style={{ color: COLORS.gold }}>Principal, VJC</p>
        </div>
      </motion.div>
    </div>
  );
};

export default About;
