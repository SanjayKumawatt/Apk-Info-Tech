import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Plus, ArrowRight, Monitor, GraduationCap, 
  ShieldCheck, BarChart3, Layers, UserCircle2, 
  Network, Database, Binary, Cpu
} from 'lucide-react';
import { Link } from 'react-router-dom';

// --- Decorative Braided Cable Component ---
const BraidedCable = ({ className, color1 = "#2563eb", color2 = "#fbbf24" }) => (
  <div className={`absolute pointer-events-none ${className}`}>
    <svg width="600" height="120" viewBox="0 0 600 120" fill="none">
      <path 
        d="M0 60C150 20 450 100 600 60" 
        stroke={color1} strokeWidth="10" strokeLinecap="round" strokeDasharray="2 20" 
      />
      <path 
        d="M0 65C150 25 450 105 600 65" 
        stroke={color2} strokeWidth="5" strokeLinecap="round" 
      />
    </svg>
  </div>
);

const MainLanding = () => {
  const scrollRef = useRef(null);
  
  // Adjusted scroll container height for slower horizontal slide
  const { scrollYProgress } = useScroll({ 
    target: scrollRef,
    offset: ["start start", "end end"]
  });

  // Slower mapping: Horizontal movement happens over a longer scroll distance
  const xTranslate = useTransform(scrollYProgress, [0.05, 0.9], ["0%", "-75%"]);

  return (
    <div className="bg-[#f8faff] font-sans selection:bg-blue-100 selection:text-blue-600">
      
      {/* --- HERO SECTION: THE ARCHITECTURE HUB --- */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
          <svg width="100%" height="100%"><pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse"><path d="M 50 0 L 0 0 0 50" fill="none" stroke="black" strokeWidth="1"/></pattern><rect width="100%" height="100%" fill="url(#grid)" /></svg>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="inline-block px-5 py-2 rounded-full border border-blue-100 bg-white shadow-sm mb-10">
            <span className="text-[11px] font-black tracking-[0.2em] text-blue-600 uppercase">A New Paradigm in Edu-Software</span>
          </motion.div>
          
          <h1 className="text-4xl md:text-[85px] font-black text-slate-900 tracking-tighter leading-[0.85] mb-10">
            Unifying intelligence <br />
            <span className="text-blue-600 italic">across the classroom.</span>
          </h1>
          
          <p className="text-xl md:text-xl text-slate-500 max-w-3xl mx-auto mb-16 leading-relaxed">
            APK INFOTECH IT SOLUTIONS PRIVATE LIMITED is building a unified infrastructure designed to bridge software efficiency with institutional growth. Our upcoming platform will deliver tools aimed at simplifying complex academic workflows.
          </p>

          
        </div>
      </section>

      {/* --- SECTION 2: SLOWER HORIZONTAL MODULES (Modular Vision) --- */}
      <section ref={scrollRef} className="relative h-[600vh]">
        <div className="sticky top-0 h-screen overflow-hidden flex items-center bg-[#f0f4f8]">
          <motion.div style={{ x: xTranslate }} className="flex gap-0 pl-[5vw]">
            {[
              { 
                tag: "EVALUATION", 
                title: "Turn assessments into intelligent workflows", 
                desc: "APK Infotech is building an evaluation framework designed to automate syllabus-aligned question generation with CO-PO mapping. When launched, the system will support multi-modal inputs-typed, handwritten, and audio-to deliver rubric-driven scores that aim to be consistent and explainable.", 
                img: "https://images.unsplash.com/photo-1610484826967-09c5720778c7?auto=format&fit=crop&q=80&w=1200",
                accent: "blue"
              },
              { 
                tag: "DISCOVERY", 
                title: "Surface what's novel in academic research", 
                desc: "We are developing a discovery engine built to ingest vast research corpuses and map literature across domains. Our vision includes identifying unexplored academic intersections and providing citation-backed opportunities that will aim to move researchers from idea to insight faster.", 
                img: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=1200",
                accent: "indigo"
              },
              { 
                tag: "OPERATIONS", 
                title: "Run institutions from one intelligent layer", 
                desc: "The platform will aim to automate timetabling, faculty allocation, and accreditation workflows through a unified data fabric. By utilizing predictive models, it is being engineered to forecast demand and optimize institutional resources with long-term adaptability in mind.", 
                img: "https://images.pexels.com/photos/35216547/pexels-photo-35216547.jpeg",
                accent: "slate"
              }
            ].map((item, i) => (
              <div key={i} className="w-screen flex-shrink-0 px-20">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                  <div className="relative">
                    <BraidedCable className="-top-32 -left-20 rotate-12 opacity-30" />
                    <span className={`text-${item.accent}-600 font-black text-xs tracking-[0.4em] uppercase mb-6 block`}>{item.tag}</span>
                    <h2 className="text-6xl font-bold text-slate-900 mb-8 leading-[1.05] tracking-tight">{item.title}</h2>
                    <p className="text-xl text-slate-500 leading-relaxed max-w-xl">{item.desc}</p>
                    <div className="mt-12 flex gap-4">
                      <div className="h-1 w-20 bg-blue-600 rounded-full" />
                      <div className="h-1 w-10 bg-slate-300 rounded-full" />
                    </div>
                  </div>
                  <div className="aspect-[4/3] bg-white rounded-[60px] shadow-2xl border-[20px] border-white overflow-hidden relative">
                    <img src={item.img} alt="Software Capability Preview" className="w-full h-full object-cover opacity-95 grayscale hover:grayscale-0 transition-all duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* --- SECTION 3: PLATFORM CAPABILITIES (The Academic Backbone) --- */}
      <section className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-24 max-w-4xl">
            <span className="text-xs font-black text-blue-600 uppercase tracking-[0.3em] block mb-6">Core Engineering</span>
            <h2 className="text-5xl md:text-6xl font-bold text-slate-900 tracking-tight">Built for every layer of the academic lifecycle</h2>
            <p className="mt-8 text-xl text-slate-500">From institutional operations to educator execution, APK Infotech aims to bring the entire lifecycle into one connected operating model.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { 
                icon: Layers, 
                title: "Academic Operations Backbone", 
                desc: "Coordinate planning, delivery, and assessment from one core.",
                features: ["Structured workflows for academic planning", "Clear ownership and version control", "Operational continuity across campuses"] 
              },
              { 
                icon: GraduationCap, 
                title: "AI-Assisted Teaching", 
                desc: "Support educators with faster, more consistent academic execution.",
                features: ["Lesson planning and content generation", "Better consistency across review teams", "Decision-support without replacing control"] 
              },
              { 
                icon: BarChart3, 
                title: "Decision Intelligence", 
                desc: "Give institutional leaders the visibility to act with confidence.",
                features: ["Dashboards designed for oversight", "Actionable insight for remediation", "Clearer path to data-driven management"] 
              }
            ].map((col, i) => (
              <div key={i} className="group p-12 rounded-[48px] bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-2xl hover:shadow-blue-100/50 transition-all duration-500">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <col.icon size={32} />
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-4">{col.title}</h4>
                <p className="text-sm text-slate-500 mb-8 leading-relaxed italic">{col.desc}</p>
                <ul className="space-y-4">
                  {col.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm font-medium text-slate-600">
                      <div className="mt-1.5 w-2 h-2 rounded-full bg-blue-500 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SECTION 4: STAKEHOLDER SUITES (Learner vs Teacher) --- */}
      <section className="py-20 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
           <div className="text-center mb-24">
              <span className="text-xs font-black text-blue-600 uppercase tracking-widest mb-4 block">Audience Pathways</span>
              <h2 className="text-5xl font-black text-slate-900 tracking-tight">Personalized experiences for every stakeholder</h2>
           </div>
           
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative">
              <BraidedCable className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-90 opacity-20 hidden lg:block" />
              
              {/* Learner Suite */}
              <div className="bg-white rounded-[60px] p-16 shadow-xl border border-slate-100 hover:border-blue-200 transition-colors">
                <div className="inline-flex p-4 bg-blue-50 text-blue-600 rounded-3xl mb-8">
                  <UserCircle2 size={40} />
                </div>
                <h3 className="text-4xl font-black text-slate-900 mb-8 uppercase tracking-tighter italic">Learner Suite</h3>
                <p className="text-xl text-slate-500 mb-10 leading-relaxed">
                  The learner experience will be built on a unified institutional data foundation, aiming to deliver adaptive progress guidance and clear career readiness.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-10 border-t border-slate-50">
                  <div className="p-6 bg-slate-50 rounded-3xl">
                    <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest block mb-2">Pathway 01</span>
                    <p className="font-bold text-slate-800">Adaptive learning journeys</p>
                  </div>
                  <div className="p-6 bg-slate-50 rounded-3xl">
                    <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest block mb-2">Pathway 02</span>
                    <p className="font-bold text-slate-800">Research and publication support</p>
                  </div>
                </div>
              </div>

              {/* Teacher Suite */}
              <div className="bg-slate-900 rounded-[60px] p-16 shadow-2xl text-white overflow-hidden relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[80px]" />
                <div className="relative z-10">
                  <div className="inline-flex p-4 bg-white/10 text-blue-400 rounded-3xl mb-8">
                    <Monitor size={40} />
                  </div>
                  <h3 className="text-4xl font-black text-white mb-8 uppercase tracking-tighter italic">Teacher Suite</h3>
                  <p className="text-xl text-slate-300 mb-10 leading-relaxed">
                    Equipping faculty with structured planning, evaluation, and reporting workflows designed for speed and institutional control.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-10 border-t border-white/5">
                    <div className="p-6 bg-white/5 rounded-3xl border border-white/10">
                      <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest block mb-2">System 01</span>
                      <p className="font-bold text-white">Assessment moderation support</p>
                    </div>
                    <div className="p-6 bg-white/5 rounded-3xl border border-white/10">
                      <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest block mb-2">System 02</span>
                      <p className="font-bold text-white">Compliance and visibility tools</p>
                    </div>
                  </div>
                </div>
              </div>
           </div>
        </div>
      </section>

      {/* --- SECTION 5: THE VISION STATEMENT (Startup Honest) --- */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-12">
          <div className="flex justify-center gap-1">
             {[...Array(5)].map((_, i) => <div key={i} className="w-2 h-2 rounded-full bg-blue-600" />)}
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter leading-none uppercase">
            Engineering a platform <br />
            <span className="text-blue-600">for the next century.</span>
          </h2>
          <p className="text-2xl text-slate-500 max-w-2xl mx-auto leading-relaxed italic">
            "We are not building another software tool; we are building a unified intelligence layer for the modern institution."
          </p>
          <div className="pt-10 flex flex-col md:flex-row gap-6 justify-center">
            <Link to={"/early-access"} className="bg-slate-950 text-white px-12 py-6 rounded-3xl font-black text-sm uppercase tracking-widest hover:bg-blue-600 transition-all shadow-2xl flex items-center justify-center gap-3">
              REGISTER EARLY INTEREST <ArrowRight size={20} />
            </Link>
            
          </div>
        </div>
      </section>

    </div>
  );
};

export default MainLanding;