
import React from 'react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
        <div className="lg:col-span-5">
          <h2 className="text-4xl font-light text-slate-900 mb-12 tracking-tight">
            Connect <span className="font-bold">With Us</span>
          </h2>
          <div className="space-y-12">
            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-[#B4975A] mb-4">Visit Us</h4>
              <p className="text-lg font-light text-slate-600 leading-relaxed">
                Plot No. 42, Knowledge Park III,<br />
                Vidisha Hills, Pune,<br />
                Maharashtra - 411001, India
              </p>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-[#B4975A] mb-4">Contact Info</h4>
              <p className="text-lg font-light text-slate-600">admissions@vidishajc.edu.in</p>
              <p className="text-lg font-light text-slate-600">+91 (20) 2567-8900</p>
            </div>
            <div className="w-full h-64 bg-slate-100 relative group overflow-hidden border border-slate-200">
              <div className="absolute inset-0 bg-slate-200 flex items-center justify-center">
                <span className="text-xs uppercase tracking-[0.2em] font-bold text-slate-400">Interactive Map View</span>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=800" 
                className="absolute inset-0 w-full h-full object-cover opacity-20 grayscale group-hover:scale-110 transition-transform duration-1000"
                alt="Map Placeholder"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white p-12 shadow-sm border border-slate-50">
          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Full Name</label>
                <input type="text" className="w-full bg-transparent border-b border-slate-200 py-3 focus:outline-none focus:border-slate-900 transition-colors" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Email Address</label>
                <input type="email" className="w-full bg-transparent border-b border-slate-200 py-3 focus:outline-none focus:border-slate-900 transition-colors" placeholder="john@example.com" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Stream Interest</label>
              <select className="w-full bg-transparent border-b border-slate-200 py-3 focus:outline-none focus:border-slate-900 transition-colors">
                <option>Science</option>
                <option>Commerce</option>
                <option>Arts</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Your Message</label>
              <textarea rows={4} className="w-full bg-transparent border-b border-slate-200 py-3 focus:outline-none focus:border-slate-900 transition-colors resize-none" placeholder="How can we help you?" />
            </div>
            <motion.button 
              whileTap={{ scale: 0.98 }}
              className="w-full bg-slate-900 text-white py-5 text-[11px] uppercase tracking-[0.3em] font-bold hover:bg-slate-800 transition-colors"
            >
              Send Message
            </motion.button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
