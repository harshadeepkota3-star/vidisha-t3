
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_ITEMS, COLORS } from '../constants';
import { SectionId } from '../types';

interface NavbarProps {
  isScrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ isScrolled }) => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: SectionId) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth',
      });
    }
    setIsOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out py-4 md:py-6 px-4 md:px-8 flex justify-between items-center ${
          isScrolled 
            ? 'bg-white/80 backdrop-blur-xl shadow-sm border-b border-slate-100' 
            : 'bg-transparent'
        }`}
      >
        <div className="flex items-center space-x-2">
          <div 
            className="w-8 h-8 flex items-center justify-center"
            style={{ backgroundColor: COLORS.royalSkyBlue }}
          >
            <span className="text-white text-[10px] font-bold">VJC</span>
          </div>
          <span className="font-semibold tracking-[0.25em] text-[12px] hidden sm:block" style={{ color: COLORS.royalSkyBlue }}>VIDISHA</span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-10">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.target}
              onClick={() => scrollToSection(item.target)}
              className="group relative flex flex-col items-center py-2"
            >
              <span className="text-[11px] uppercase tracking-[0.25em] text-slate-500 font-semibold group-hover:text-slate-900 transition-colors">
                {item.label}
              </span>
              <motion.div
                className="absolute -bottom-0.5 w-0 h-[1.5px] transition-all duration-500 group-hover:w-full"
                style={{ backgroundColor: COLORS.gold }}
                initial={false}
              />
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={() => scrollToSection('admissions')}
            className="hidden sm:block px-6 py-2.5 text-[10px] uppercase tracking-[0.2em] font-bold border transition-all duration-500 hover:text-white"
            style={{ borderColor: COLORS.silver, color: COLORS.royalSkyBlue }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = COLORS.royalSkyBlue;
              e.currentTarget.style.borderColor = COLORS.royalSkyBlue;
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.borderColor = COLORS.silver;
            }}
          >
            Apply Now
          </button>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 focus:outline-none"
            style={{ color: COLORS.royalSkyBlue }}
            onClick={() => setIsOpen(!isOpen)}
          >
            <div className="space-y-1.5">
              <span className={`block w-6 h-0.5 bg-current transition-transform duration-500 ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-6 h-0.5 bg-current transition-opacity duration-500 ${isOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-6 h-0.5 bg-current transition-transform duration-500 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 lg:hidden bg-white/98 backdrop-blur-2xl flex flex-col justify-center items-center space-y-8 pt-20"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.target}
                onClick={() => scrollToSection(item.target)}
                className="text-xl uppercase tracking-[0.3em] font-light transition-colors"
                style={{ color: COLORS.silver }}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => scrollToSection('admissions')}
              className="mt-8 px-10 py-4 text-white text-xs uppercase tracking-[0.2em] font-bold shadow-lg"
              style={{ backgroundColor: COLORS.royalSkyBlue }}
            >
              Apply Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
