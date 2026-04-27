import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  BookOpen, 
  CheckCircle2, 
  FileSearch, 
  Settings2, 
  Shapes, 
  Network 
} from 'lucide-react';

const AcademicSolutions = () => {
  return (
    <div className="bg-white min-h-screen pt-32 pb-20 selection:bg-blue-100 selection:text-blue-600">
      
      {/* SECTION 1: THE SOLUTION OVERVIEW (Opening Critique) */}
      <section className="max-w-7xl mx-auto px-8 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-end">
          <div>
            <span className="text-blue-600 font-black text-[11px] tracking-[0.4em] uppercase mb-8 block">
              The Framework
            </span>
            <h1 className="text-5xl md:text-8xl font-black text-slate-900 tracking-tighter leading-[0.9] mb-10">
              Architecture for <br />
              <span className="text-slate-400">academic rigor.</span>
            </h1>
          </div>
          <div className="pb-4">
            <p className="text-xl md:text-2xl text-slate-500 leading-relaxed font-medium">
              APK INFOTECH IT SOLUTIONS PRIVATE LIMITED is architecting specialized environments designed to optimize the four key pillars of the academic lifecycle. Our upcoming tools will aim to bridge the gap between heavy-handed administration and actual learning outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: SECTOR CHALLENGE BLOCKS (Problem-Solution Prose) */}
      <section className="max-w-7xl mx-auto px-8 mb-40">
        <div className="space-y-12">
          {[
            {
              id: "01",
              title: "Assessment & Examination",
              challenge: "The current friction in academic assessments lies in the manual overhead of CO-PO mapping and diverse input processing.",
              solution: "Our upcoming evaluation framework is being built to automate syllabus-aligned question generation. When the platform launches, it will aim to deliver rubric-driven scores that are consistent and explainable, regardless of whether the input is typed or handwritten.",
              icon: BookOpen,
              img: "https://images.pexels.com/photos/31115182/pexels-photo-31115182.jpeg"
            },
            {
              id: "02",
              title: "Adaptive Learning",
              challenge: "One-size-fits-all curriculum delivery often fails to identify individual knowledge gaps until it is too late.",
              solution: "We are engineering AI agents designed to pinpoint learning gaps from real-time performance. The APK Infotech layer will aim to scaffold assignments progressively-adapting in difficulty and language to suit each learner's specific trajectory.",
              icon: Network,
              img: "https://images.pexels.com/photos/6683933/pexels-photo-6683933.jpeg"
            },
            {
              id: "03",
              title: "Research Discovery",
              challenge: "Navigating vast research corpuses often results in missed opportunities for cross-disciplinary innovation.",
              solution: "The discovery engine we are developing is intended to map literature across domains. It will be built to identify unexplored intersections and provide citation-backed opportunities aimed at moving researchers from idea to insight faster.",
              icon: FileSearch,
              img: "https://images.pexels.com/photos/7092580/pexels-photo-7092580.jpeg"
            },
            {
              id: "04",
              title: "Institutional Intelligence",
              challenge: "Fragmented administrative data makes institutional forecasting and accreditation compliance slow and manual.",
              solution: "We are building an operational orchestrator aimed at automating timetabling and faculty allocation. Through a unified data fabric, the system will aim to forecast demand and optimize resources with long-term adaptability.",
              icon: Settings2,
              img: "https://images.pexels.com/photos/19867355/pexels-photo-19867355.jpeg"
            }
          ].map((item, i) => (
            <div key={i} className="group grid grid-cols-1 lg:grid-cols-12 gap-0 border border-slate-100 rounded-[60px] overflow-hidden hover:shadow-2xl hover:shadow-blue-50 transition-all duration-700">
              <div className="lg:col-span-7 p-12 md:p-20 flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-8">
                  <span className="text-6xl font-black text-slate-100 group-hover:text-blue-100 transition-colors">{item.id}</span>
                  <item.icon className="text-blue-600" size={32} />
                  <h2 className="text-3xl font-black text-slate-900 tracking-tight uppercase italic">{item.title}</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-4">The Challenge</span>
                    <p className="text-slate-600 font-medium leading-relaxed">{item.challenge}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest block mb-4">Our Response</span>
                    <p className="text-slate-500 leading-relaxed italic">{item.solution}</p>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5 relative h-[400px] lg:h-auto overflow-hidden">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-blue-600/10 mix-blend-multiply" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: SYSTEM COMMITMENT (Security & Integrity) */}
      <section className="max-w-7xl mx-auto px-8 mb-32">
        <div className="bg-slate-950 rounded-[60px] p-12 md:p-24 text-white relative overflow-hidden text-center">
          <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
             <svg width="100%" height="100%"><pattern id="solGrid" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1"/></pattern><rect width="100%" height="100%" fill="url(#solGrid)" /></svg>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-black mb-10 tracking-tight relative z-10">Engineering trust into every layer.</h2>
          <p className="text-xl text-slate-400 leading-relaxed mb-16 max-w-3xl mx-auto relative z-10">
            APK INFOTECH IT SOLUTIONS PRIVATE LIMITED is being established in 2026 to ensure institutional data remains an asset, not a liability. We are committed to applying robust security measures and role-aware data protection protocols upon our official launch.
          </p>
          
          <div className="flex flex-wrap justify-center gap-8 relative z-10">
            {["Governance Native", "Architecture First", "Compliance Ready"].map((tag, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle2 className="text-blue-500" size={18} />
                <span className="text-sm font-bold uppercase tracking-[0.2em]">{tag}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: CALL TO ACTION */}
      <section className="max-w-4xl mx-auto px-8 text-center">
        <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter mb-10">What we are building is for the <span className="text-blue-600 italic">visionary institution.</span></h2>
        <p className="text-xl text-slate-500 mb-12">
          Whether you are modernizing academic evaluation or aiming to improve institutional visibility, we invite you to register early interest.
        </p>
        <Link 
          to="/contact" 
          className="inline-flex items-center gap-4 bg-slate-950 text-white px-12 py-6 rounded-3xl font-black text-sm uppercase tracking-[0.2em] hover:bg-blue-600 transition-all shadow-2xl"
        >
          Register Early Interest <ArrowRight size={20} />
        </Link>
      </section>

    </div>
  );
};

export default AcademicSolutions;