
import React from 'react';
import { motion } from 'framer-motion';
import { COLORS } from '../constants';

const STEPS = [
  { title: 'Inquiry', desc: 'Visit our campus or fill out the online inquiry form to get detailed information about our programs.' },
  { title: 'Application', desc: 'Submit the completed application form along with 10th standard marksheets and necessary documents.' },
  { title: 'Counseling', desc: 'Attend a personal interview and counseling session with our expert faculty to discuss career goals.' },
  { title: 'Enrollment', desc: 'Once selected, complete the fee payment and document verification to secure your admission.' }
];

const Admissions: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8">
      <div className="p-10 md:p-24 relative overflow-hidden shadow-2xl" style={{ backgroundColor: '#1E293B' }}>
        {/* Abstract Background Design */}
        <div 
          className="absolute top-0 right-0 w-1/2 h-full -skew-x-12 translate-x-24 pointer-events-none opacity-10" 
          style={{ backgroundColor: COLORS.gold }}
        />
        
        <div className="relative z-10 max-w-2xl">
          <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold mb-6" style={{ color: COLORS.gold }}>Process & Eligibility</h4>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-light mb-12 md:mb-16 leading-tight tracking-tight text-white">
            Begin Your <br />
            <span className="font-bold" style={{ color: COLORS.royalSkyBlue }}>Educational Odyssey</span>
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 md:gap-12 mb-16">
            {STEPS.map((step, idx) => (
              <div key={idx} className="flex space-x-5">
                <span className="text-lg font-bold font-mono opacity-80" style={{ color: COLORS.gold }}>0{idx + 1}</span>
                <div>
                  <h5 className="text-white text-xs font-bold uppercase tracking-widest mb-2">{step.title}</h5>
                  <p className="text-slate-400 text-[13px] font-light leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
            <button 
              className="text-white px-8 md:px-10 py-4 text-[10px] uppercase tracking-[0.2em] font-bold transition-all duration-700 hover:brightness-110"
              style={{ backgroundColor: COLORS.royalSkyBlue }}
            >
              Apply for Admission
            </button>
            <button 
              className="border text-white px-8 md:px-10 py-4 text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-white/10 transition-all duration-700"
              style={{ borderColor: COLORS.silver }}
            >
              Download Brochure
            </button>
          </div>
        </div>

        <div className="hidden xl:block absolute bottom-12 right-12 text-right">
          <p className="text-[10px] uppercase tracking-[0.2em] font-bold mb-2" style={{ color: COLORS.gold }}>Next Intake Session</p>
          <p className="text-3xl font-light text-white">August 15, 2025</p>
          <p className="text-white/40 text-[9px] uppercase tracking-widest mt-1">Application Deadline</p>
        </div>
      </div>
    </div>
  );
};

export default Admissions;
