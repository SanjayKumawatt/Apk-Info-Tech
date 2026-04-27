import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Users, 
  Settings, 
  Rocket, 
  ArrowRight, 
  CheckCircle2, 
  Mail, 
  Building2, 
  ShieldCheck, 
  Monitor,
  Send
} from 'lucide-react';

const EarlyAccess = () => {
  const [submitted, setSubmitted] = useState(false);

  // Success state handler without browser alerts
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-white min-h-screen pt-32 pb-20 selection:bg-blue-100 selection:text-blue-600">
      
      {/* SECTION 1: THE INVITATION (Scenario-based Opening) */}
      <section className="max-w-7xl mx-auto px-8 mb-32">
        <div className="max-w-4xl">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-blue-600 font-black text-[11px] tracking-[0.4em] uppercase mb-8 block"
          >
            Priority Enrollment
          </motion.span>
          <h1 className="text-5xl md:text-8xl font-black text-slate-900 tracking-tighter leading-[0.9] mb-12 uppercase italic">
            Shape the future <br />
            <span className="text-slate-400 not-italic">of your campus.</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-500 leading-relaxed font-medium">
            APK INFOTECH IT SOLUTIONS PRIVATE LIMITED is currently in active development. We are seeking visionary institutional partners to join our Early Access Program-an initiative designed to integrate real-world academic feedback directly into our engineering roadmap.
          </p>
        </div>
      </section>

      {/* SECTION 2: THE THREE-PHASE JOURNEY (Unique Structure) */}
      <section className="max-w-7xl mx-auto px-8 mb-40">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Visual Connection Line */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-[1px] bg-slate-100 -z-10" />
          
          {[
            {
              step: "01",
              title: "Insight & Alignment",
              desc: "Participants will be able to join exclusive design sessions with our core engineering team. This phase is intended to ensure our platform's modules align perfectly with your institution's specific operational needs.",
              icon: Settings,
              img: "https://images.pexels.com/photos/7876669/pexels-photo-7876669.jpeg"
            },
            {
              step: "02",
              title: "Priority Sandbox",
              desc: "Early adopters will receive priority deployment access once the foundational architecture is ready. Your team will have the opportunity to test upcoming features in a controlled, governance-first environment.",
              icon: Users,
              img: "https://images.pexels.com/photos/36496969/pexels-photo-36496969.jpeg"
            },
            {
              step: "03",
              title: "Launch Day Readiness",
              desc: "By joining early, your institution will be aimed at achieving full operational integration on day one of our official launch. We are building dedicated support channels to handle this transition seamlessly.",
              icon: Rocket,
              img: "https://images.unsplash.com/photo-1561489401-fc2876ced162?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            }
          ].map((phase, i) => (
            <div key={i} className="group bg-white border border-slate-100 p-10 rounded-[50px] hover:shadow-2xl hover:shadow-blue-50 transition-all duration-500">
              <div className="w-16 h-16 bg-[#f8faff] rounded-2xl flex items-center justify-center mb-10 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <phase.icon size={28} />
              </div>
              <span className="text-6xl font-black text-slate-100 group-hover:text-blue-100 transition-colors block mb-6">{phase.step}</span>
              <h3 className="text-2xl font-bold text-slate-900 mb-6 uppercase tracking-tighter">{phase.title}</h3>
              <p className="text-slate-500 leading-relaxed mb-8">{phase.desc}</p>
              <div className="aspect-video rounded-3xl overflow-hidden grayscale group-hover:grayscale-0 transition-all">
                <img src={phase.img} alt={phase.title} className="w-full h-full object-cover" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: ENROLLMENT FORM / SUCCESS STATE */}
      <section className="max-w-7xl mx-auto px-8 mb-40">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-10 tracking-tight italic">Register Interest.</h2>
            <p className="text-xl text-slate-500 leading-relaxed mb-10">
              We are currently accepting a limited number of institutions for our 2026 insight program. Please provide the following details to begin the dialogue.
            </p>
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-slate-600">
                <Mail className="text-blue-600" size={20} />
                <span className="font-bold text-sm">Direct Contact: <div className="underline decoration-blue-100 underline-offset-4">contact@apk-infotech-sol.in</div></span>
              </div>
              <p className="text-xs text-slate-400 italic">"We respond to all enrollment requests within one working day."</p>
            </div>
          </div>

          <div className="relative">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form 
                  key="access-form"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onSubmit={handleSubmit}
                  className="bg-slate-950 p-10 md:p-16 rounded-[60px] text-white shadow-2xl relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 blur-[80px] pointer-events-none" />
                  <div className="space-y-8 relative z-10">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Full Name</label>
                      <input required type="text" placeholder="Your Name" className="w-full bg-white/5 border border-white/10 p-5 rounded-3xl focus:outline-none focus:border-blue-500 transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Institution Name</label>
                      <input required type="text" placeholder="University/School Name" className="w-full bg-white/5 border border-white/10 p-5 rounded-3xl focus:outline-none focus:border-blue-500 transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Email Address</label>
                      <input required type="email" placeholder="official@institution.in" className="w-full bg-white/5 border border-white/10 p-5 rounded-3xl focus:outline-none focus:border-blue-500 transition-all" />
                    </div>
                    <button type="submit" className="w-full bg-blue-600 py-6 rounded-3xl font-black text-xs uppercase tracking-[0.2em] hover:bg-blue-500 transition-all shadow-xl shadow-blue-900/50 flex items-center justify-center gap-3">
                      JOIN THE WAITLIST
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div 
                  key="access-success"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-blue-600 p-16 rounded-[60px] text-center text-white shadow-2xl h-full flex flex-col items-center justify-center space-y-8 shadow-blue-100"
                >
                  <div className="w-24 h-24 bg-white/20 rounded-[40px] flex items-center justify-center border border-white/20 backdrop-blur-sm">
                    <CheckCircle2 size={48} className="text-white" />
                  </div>
                  <h2 className="text-4xl font-black tracking-tighter uppercase italic">Request Logged.</h2>
                  <p className="text-blue-100 text-lg leading-relaxed max-w-sm">
                    Thank you for applying. A member of our team will aim to reach out within one working day to discuss next steps.
                  </p>
                  <button onClick={() => setSubmitted(false)} className="text-[10px] font-black uppercase tracking-widest bg-white text-blue-600 px-8 py-4 rounded-2xl hover:bg-blue-50 transition-all">
                    Send Another Request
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

export default EarlyAccess;