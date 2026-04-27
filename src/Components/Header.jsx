import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import logo from "../assets/logo.png"

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Nav items - Limited to 4 items for a clean pill-shaped look
  const navigation = [
    { name: 'The Vision', to: '/vision' },
    { name: 'Future Tech', to: '/tech' },
    { name: 'Academic Solutions', to: '/solutions' },
    { name: 'Reach Us', to: '/contact' },
  ];

  return (
    <header className="fixed w-full top-0 z-50 px-4 py-6">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between">
        
        {/* Full Registered Company Name */}
        <Link to="/" className="flex hover:opacity-80 transition-opacity">
        <img src={logo} className='h-9 mb-1 ml-5' alt="" />
          
        </Link>

        {/* Pill-Shaped Navigation */}
        <nav className="hidden lg:flex items-center bg-white/70 backdrop-blur-xl border border-white/40 shadow-lg shadow-slate-200/50 rounded-full px-8 py-3 space-x-8">
          {navigation.map((item, index) => (
            <React.Fragment key={item.name}>
              <Link
                to={item.to}
                className="text-[12px] font-bold text-slate-600 hover:text-blue-600 transition-colors uppercase tracking-widest"
              >
                {item.name}
              </Link>
              {/* Unique Separator */}
              {index !== navigation.length - 1 && (
                <span className="text-slate-300 text-[10px]">::</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        {/* Action Buttons using Link Tag */}
        <div className="hidden lg:flex items-center gap-4">
          
          <Link 
            to="/early-access" 
            className="group bg-slate-950 text-white px-6 py-2.5 rounded-full text-xs font-black hover:bg-blue-600 transition-all flex items-center gap-2 uppercase tracking-widest"
          >
            EARLY ACCESS
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden p-3 bg-white rounded-full shadow-md text-slate-900 active:scale-90 transition-transform"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-24 left-4 right-4 bg-white/95 backdrop-blur-2xl rounded-[32px] p-8 shadow-2xl border border-slate-100 z-50"
          >
            <div className="flex flex-col gap-6">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.to}
                  onClick={() => setIsOpen(false)}
                  className="text-xl font-black text-slate-900 border-b border-slate-50 pb-4 uppercase tracking-tighter"
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex flex-col gap-4 pt-4">
                
                <Link 
                  to="/early-access"
                  onClick={() => setIsOpen(false)}
                  className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-blue-200 text-center"
                >
                  REQUEST EARLY ACCESS
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;