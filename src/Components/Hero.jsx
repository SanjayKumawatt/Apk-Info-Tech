import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png'

const Hero = () => {
  // Service cards data - Following EduTech & Software Activity
  const features = [
    { id: 1, title: "Adaptive Learning Systems", position: "left-10 top-1/3" },
    { id: 2, title: "Intelligent Exam Frameworks", position: "bottom-10 left-1/9" },
    { id: 3, title: "Institutional Automation", position: "bottom-10 right-1/5" },
    { id: 4, title: "Next-Gen Software Solutions", position: "right-10 top-1/3" },
  ];

  return (
    <section className="relative min-h-screen bg-[#f8faff] overflow-hidden pt-32 pb-20">
      
      {/* Background Decorative Elements (The "Wires" feel) */}
      <div className="absolute inset-0 pointer-events-none">
        <svg className="w-full h-full opacity-20" viewBox="0 0 1440 800" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M-100 400C200 300 400 600 720 400C1040 200 1240 500 1540 400" stroke="url(#gradient1)" strokeWidth="40" strokeLinecap="round" />
          <defs>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="50%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
        
        {/* Top Announcement Pill */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 bg-white border border-blue-100 rounded-full px-4 py-1.5 mb-8 shadow-sm"
        >
          <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
          <span className="text-xs font-bold text-slate-600 tracking-wide uppercase">
            Vision 2026: Engineering the future of learning
          </span>
          <ArrowRight size={14} className="text-blue-600" />
        </motion.div>

        {/* Main Heading - Startup Honest & Impactful */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1] max-w-5xl mx-auto mb-8"
        >
          Redefining intelligence across the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">educational landscape</span>
        </motion.h1>

        {/* Description - Forward Looking (Rule #5) */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-12"
        >
          APK Infotech is building a unified infrastructure designed to harmonize software efficiency with academic growth. Our upcoming platform will offer tools aimed at simplifying institutional workflows and personalizing the learner journey.
        </motion.p>

        {/* Call to Action */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <Link to={"/early-access"} className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold text-sm hover:bg-blue-600 transition-all shadow-xl shadow-slate-200">
            REGISTER EARLY INTEREST
          </Link>
        </motion.div>

        {/* Feature Cards Layout - Similar to Screenshot */}
        <div className="mt-24 relative h-[400px] hidden md:block">
          {features.map((feat, index) => (
            <motion.div
              key={feat.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className={`absolute ${feat.position} bg-white/80 backdrop-blur-md border border-white p-4 rounded-2xl shadow-xl flex items-center gap-3 group hover:scale-105 transition-transform cursor-default`}
            >
              <span className="text-[13px] font-bold text-slate-800 whitespace-nowrap uppercase tracking-wider">
                {feat.title}
              </span>
              <div className="bg-slate-50 p-1 rounded-lg border border-slate-100">
                <Plus size={16} className="text-blue-500 group-hover:rotate-90 transition-transform duration-300" />
              </div>
            </motion.div>
          ))}
          
          {/* Central Connecting Hub (Visual only) */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-full border border-blue-100 flex items-center justify-center animate-pulse">
            <img src={logo} className='h-12' alt="" />
          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;