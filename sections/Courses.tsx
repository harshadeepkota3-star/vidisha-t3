
import React from 'react';
import { motion } from 'framer-motion';
import { COURSES, COLORS } from '../constants';

const Courses: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-8">
      <div className="mb-20">
        <h2 className="text-4xl font-light tracking-tight" style={{ color: COLORS.slateDark }}>
          Academic <span className="font-bold" style={{ color: COLORS.royalSkyBlue }}>Pathways</span>
        </h2>
        <div className="h-1 w-24 mt-6" style={{ backgroundColor: COLORS.gold }} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {COURSES.map((course, idx) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1, duration: 0.8 }}
            viewport={{ once: true }}
            whileHover={{ y: -15, scale: 1.02 }}
            className="group bg-white p-10 border transition-all duration-500 hover:shadow-2xl relative overflow-hidden"
            style={{ borderColor: COLORS.silver + '33' }}
          >
            {/* Subtle numbering background */}
            <span 
              className="absolute -top-4 -right-4 text-9xl font-bold opacity-10 group-hover:opacity-20 transition-opacity"
              style={{ color: COLORS.gold }}
            >
              0{idx + 1}
            </span>

            <h4 className="text-xs uppercase tracking-[0.3em] font-bold mb-4" style={{ color: COLORS.gold }}>
              {course.subTitle}
            </h4>
            <h3 className="text-3xl font-light mb-6 tracking-tight" style={{ color: COLORS.royalSkyBlue }}>
              {course.title}
            </h3>
            <p className="text-slate-500 font-light mb-10 leading-relaxed text-sm">
              {course.description}
            </p>

            <ul className="space-y-4 mb-12">
              {course.highlights.map((h, i) => (
                <li key={i} className="flex items-center text-xs tracking-widest uppercase font-medium text-slate-400">
                  <span className="w-1.5 h-1.5 mr-4 rounded-full" style={{ backgroundColor: COLORS.gold }} />
                  {h}
                </li>
              ))}
            </ul>

            <button className="flex items-center text-[10px] uppercase tracking-[0.2em] font-bold transition-colors group-hover:brightness-75" style={{ color: COLORS.royalSkyBlue }}>
              View Syllabus 
              <svg className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
            
            <div className="absolute bottom-0 left-0 w-full h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" style={{ backgroundColor: COLORS.gold }} />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Courses;
