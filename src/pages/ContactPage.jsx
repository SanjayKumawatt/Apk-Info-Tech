import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Globe, ArrowRight, CheckCircle2, MessageSquare, Building2, Send } from 'lucide-react';

const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false);

  // Form submission handler without browser alert
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-white min-h-screen pt-32 pb-20 selection:bg-blue-100 selection:text-blue-600">
      
      {/* SECTION 1: THE OPENER (Reach Us Context) */}
      <section className="max-w-7xl mx-auto px-8 mb-24">
        <div className="max-w-4xl">
          <span className="text-blue-600 font-black text-[11px] tracking-[0.4em] uppercase mb-8 block">
            Direct Communication
          </span>
          <h1 className="text-5xl md:text-8xl font-black text-slate-900 tracking-tighter leading-[0.9] mb-12">
            Let's start the <span className="text-slate-400">dialogue.</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-500 leading-relaxed font-medium">
            APK INFOTECH IT SOLUTIONS PRIVATE LIMITED is currently in active development. We invite institutional leaders and academic stakeholders to reach out as we architect the future of institutional intelligence.
          </p>
        </div>
      </section>

      {/* SECTION 2: DUAL-PATH (Context + Form) */}
      <section className="max-w-7xl mx-auto px-8 mb-40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          
          {/* Left Side: Context & Direct Info */}
          <div className="lg:col-span-5 space-y-12">
            <div className="p-10 bg-slate-50 rounded-[40px] border border-slate-100">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6">3 things to know</h3>
              <ul className="space-y-6">
                {[
                  "We are a fresh 2026 startup building from a clean slate.",
                  "All communications are handled by our core engineering team.",
                  "We respond within one working day."
                ].map((note, i) => (
                  <li key={i} className="flex gap-4 text-slate-500 font-medium text-base">
                    <span className="text-blue-600 font-black">0{i+1}.</span>
                    {note}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-8 px-4">
              <div className="flex gap-6 items-start">
                <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl"><Mail size={24} /></div>
                <div>
                  <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Direct Email</span>
                  <div className="text-xl font-bold text-slate-900 hover:text-blue-600 transition-colors underline decoration-blue-100 underline-offset-4">
                    contact@apk-infotech-sol.in
                  </div>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl"><MapPin size={24} /></div>
                <div>
                  <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Registered Office</span>
                  <p className="text-lg font-bold text-slate-900 leading-snug">
                    P.no. 65, 5th St, Ram Nagar, Mannivakkam, Kanchipuram, Chinglepet, Tamil Nadu, 600048.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl"><Globe size={24} /></div>
                <div>
                  <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Network</span>
                  <p className="text-lg font-bold text-slate-900">apk-infotech-sol.in</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: The Form / Success State */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form 
                  key="contact-form"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onSubmit={handleSubmit}
                  className="bg-[#f8faff] p-10 md:p-16 rounded-[60px] border border-blue-50 space-y-8"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Full Name</label>
                      <input required type="text" placeholder="e.g. Rahul Sharma" className="w-full bg-white border border-slate-100 p-5 rounded-3xl focus:outline-none focus:border-blue-600 transition-colors shadow-sm" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Email Address</label>
                      <input required type="email" placeholder="e.g. rahul@institution.in" className="w-full bg-white border border-slate-100 p-5 rounded-3xl focus:outline-none focus:border-blue-600 transition-colors shadow-sm" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Organization Type</label>
                    <select className="w-full bg-white border border-slate-100 p-5 rounded-3xl focus:outline-none focus:border-blue-600 transition-colors shadow-sm appearance-none cursor-pointer">
                      <option>Academic Institution</option>
                      <option>EduTech Partner</option>
                      <option>Software Research</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Message</label>
                    <textarea required rows="5" placeholder="How can our upcoming architecture help your institution?" className="w-full bg-white border border-slate-100 p-5 rounded-3xl focus:outline-none focus:border-blue-600 transition-colors shadow-sm resize-none" />
                  </div>

                  <button type="submit" className="w-full bg-slate-950 text-white py-6 rounded-3xl font-black text-sm uppercase tracking-[0.2em] hover:bg-blue-600 transition-all shadow-2xl flex items-center justify-center gap-3">
                    SEND MY QUESTION
                    <Send size={18} />
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success-message"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-blue-600 rounded-[60px] p-16 text-center text-white h-full flex flex-col items-center justify-center space-y-8 shadow-2xl shadow-blue-200"
                >
                  <div className="w-24 h-24 bg-white/20 rounded-[40px] flex items-center justify-center backdrop-blur-sm border border-white/20">
                    <CheckCircle2 size={48} className="text-white" />
                  </div>
                  <h2 className="text-4xl font-black tracking-tight leading-none italic uppercase">Message Received.</h2>
                  <p className="text-blue-100 text-xl font-medium max-w-sm">
                    Thank you for reaching out. A member of our engineering team will aim to contact you within one working day.
                  </p>
                  <button onClick={() => setSubmitted(false)} className="text-xs font-black uppercase tracking-widest bg-white text-blue-600 px-8 py-4 rounded-2xl hover:bg-blue-50 transition-colors">
                    Send Another Inquiry
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

    </div>
  );
};

export default ContactPage;