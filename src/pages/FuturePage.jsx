import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Cpu, 
  Network, 
  Database, 
  ShieldCheck, 
  ArrowRight, 
  Zap, 
  Binary, 
  Code2, 
  Blocks 
} from 'lucide-react';

const FuturePage = () => {
  return (
    <div className="bg-white min-h-screen pt-32 pb-20 selection:bg-blue-100 selection:text-blue-600">
      
      {/* SECTION 1: THE TECHNICAL MANIFESTO (Scenario-based Opening) */}
      <section className="max-w-7xl mx-auto px-6 mb-32 relative">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[500px] bg-blue-50/50 blur-[120px] -z-10 rounded-full" />
        
        <div className="max-w-4xl">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-blue-600 font-black text-[11px] tracking-[0.4em] uppercase mb-8 block"
          >
            System Architecture
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-black text-slate-900 tracking-tighter leading-[0.9] mb-12"
          >
            Engineering the <br />
            <span className="text-slate-400">Institutional OS.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-slate-500 leading-relaxed font-medium"
          >
            APK INFOTECH IT SOLUTIONS PRIVATE LIMITED is architecting a unified software layer designed to eliminate the friction between administrative data and academic outcomes. Our engineering focus is on building a reliable, scalable infrastructure that will aim to harmonize all institutional workflows into a single intelligent core.
          </motion.p>
        </div>
      </section>

      {/* SECTION 2: THE STACK SCHEMATIC (Layered Visualization) */}
      <section className="max-w-7xl mx-auto px-6 mb-40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          <div className="lg:col-span-5 sticky top-40">
            <h2 className="text-4xl font-black text-slate-900 mb-8 tracking-tight">The Modular Core</h2>
            <p className="text-slate-500 text-lg leading-relaxed mb-10">
              We are developing our platform as a series of interconnected environments, each engineered for a specific layer of the academic lifecycle.
            </p>
            
            <div className="space-y-4">
              {[
                "Designed for high-concurrency environments",
                "Built for cross-departmental data flow",
                "Aiming for zero-latency administrative sync"
              ].map((point, i) => (
                <div key={i} className="flex items-center gap-3 text-sm font-bold text-blue-600 uppercase tracking-widest">
                  <div className="w-2 h-2 rounded-full bg-blue-600" />
                  {point}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            {[
              {
                icon: Binary,
                title: "Evaluation Engine",
                desc: "We are building an assessment framework designed to process multi-modal academic inputs. The system will aim to automate syllabus-aligned question generation and deliver rubric-driven scoring based on institutional standards.",
                img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800"
              },
              {
                icon: Network,
                title: "Adaptive Data Fabric",
                desc: "Our architecture is being engineered to identify knowledge gaps dynamically. When launched, the platform will deliver personalized learning trajectories aimed at ensuring no student falls behind due to lack of visibility.",
                img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc48?auto=format&fit=crop&q=80&w=800"
              },
              {
                icon: Blocks,
                title: "Operational Orchestrator",
                desc: "A centralized layer intended to automate resource planning, timetabling, and accreditation workflows. We are developing this to forecast institutional demand and optimize faculty allocation without manual overhead.",
                img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800"
              }
            ].map((module, i) => (
              <div key={i} className="group p-8 md:p-12 bg-[#f8faff] rounded-[50px] border border-blue-50 overflow-hidden relative transition-all duration-500 hover:shadow-2xl">
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <module.icon size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4 uppercase tracking-tighter italic">{module.title}</h3>
                  <p className="text-slate-500 text-lg leading-relaxed mb-10 max-w-md">{module.desc}</p>
                </div>
                
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: THE INTEGRITY COMMITMENT (Strict Rule #5 & #6 Compliance) */}
      <section className="max-w-7xl mx-auto px-6 mb-40">
        <div className="bg-blue-600 rounded-[60px] p-12 md:p-24 text-white relative overflow-hidden shadow-2xl shadow-blue-200">
          <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
            <svg width="100%" height="100%"><pattern id="techGrid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/></pattern><rect width="100%" height="100%" fill="url(#techGrid)" /></svg>
          </div>
          
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center mb-8 border border-white/20 backdrop-blur-sm">
                <ShieldCheck size={36} />
              </div>
              <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">Security & Governance Protocols</h2>
            </div>
            
            <div>
              <p className="text-xl text-blue-100 leading-relaxed mb-10 font-medium">
                As a startup incorporated in 2026, we are engineering our systems with privacy as a foundational layer. APK INFOTECH IT SOLUTIONS PRIVATE LIMITED is committed to applying appropriate, robust security measures and data protection protocols upon our official launch.
              </p>
              <div className="flex flex-wrap gap-4">
                {["Role-Aware Access", "Audit Readiness", "Governance First"].map((tag, i) => (
                  <span key={i} className="text-[10px] font-black text-white bg-white/10 border border-white/20 px-5 py-2 rounded-full uppercase tracking-widest">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: THE DEVELOPMENT STATUS (Startup Honesty) */}
      <section className="max-w-4xl mx-auto px-6 text-center space-y-12">
        <div className="inline-flex items-center gap-2 px-6 py-2 bg-slate-50 border border-slate-100 rounded-full">
          <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Status: Active Development</span>
        </div>
        
        <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight leading-none">
          Bridging software capability with <span className="text-blue-600 underline underline-offset-[12px] decoration-blue-100">academic reality.</span>
        </h2>
        
        <p className="text-xl text-slate-500 leading-relaxed max-w-2xl mx-auto">
          We are currently inviting institutions to participate in early insight sessions to help refine our architectural roadmap.
        </p>

        <div className="pt-10">
          <Link 
            to="/contact" 
            className="group inline-flex items-center gap-4 bg-slate-950 text-white px-12 py-6 rounded-3xl font-black text-sm uppercase tracking-[0.2em] hover:bg-blue-600 transition-all shadow-2xl"
          >
            Register Early Interest <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

    </div>
  );
};

export default FuturePage;