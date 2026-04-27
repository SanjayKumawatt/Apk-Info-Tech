import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const modules = [
  {
    id: "01",
    tag: "SMART EXAMINATION",
    title: "Turn every assessment into an intelligent, paperless workflow",
    desc: "APK Infotech is building an evaluation framework designed to automate syllabus-aligned question generation with CO-PO mapping. When launched, the system will support multi-modal inputs to deliver consistent, rubric-driven scoring.",
    image: "https://images.unsplash.com/photo-1610484826967-09c5720778c7?q=80&w=1000&auto=format&fit=crop", // Educational Dashboard Placeholder
    color: "text-blue-600"
  },
  {
    id: "02",
    tag: "PERSONALIZED LEARNING",
    title: "Close every knowledge gap before it becomes a barrier",
    desc: "Our upcoming AI agents are being engineered to pinpoint individual learning gaps from exam performance. The platform will aim to scaffold assignments progressively-adapting in difficulty and depth for every student.",
    image: "https://images.pexels.com/photos/5649518/pexels-photo-5649518.jpeg", // Data Visualization Placeholder
    color: "text-emerald-600"
  },
  {
    id: "03",
    tag: "RESEARCH COPILOTS",
    title: "Surface what's novel, map what's known, build what's next",
    desc: "We are developing a cross-disciplinary discovery engine designed to ingest vast research corpuses. It will be built to identify unexplored academic intersections and provide citation-backed opportunities for faster insight.",
    image: "https://images.pexels.com/photos/6549356/pexels-photo-6549356.jpeg", // Research/Lab Placeholder
    color: "text-orange-500"
  },
  {
    id: "04",
    tag: "INSTITUTION COPILOTS",
    title: "Run your entire institution from one intelligent layer",
    desc: "The APK Infotech layer will aim to automate timetabling, faculty allocation, and accreditation workflows. By utilizing predictive models, it will be designed to forecast demand and optimize institutional resources.",
    image: "https://images.pexels.com/photos/35216547/pexels-photo-35216547.jpeg", // Management Dashboard Placeholder
    color: "text-purple-600"
  }
];

const ModularVision = () => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Horizontal scroll mapping: 0% to -75% movement
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  return (
    <section ref={targetRef} className="relative h-[400vh] bg-white">
      {/* Sticky Container */}
      <div className="sticky top-15 h-screen flex items-center overflow-hidden">
        
        {/* Navigation Indicators (From Screenshot) */}
        <div className="absolute top-10 left-0 w-full z-20 flex justify-center gap-4 px-4">
          {modules.map((m) => (
            <div key={m.id} className="bg-slate-50 border border-slate-200 px-6 py-2 rounded-xl text-[10px] font-bold text-slate-400 tracking-widest uppercase">
              {m.tag}
            </div>
          ))}
        </div>

        {/* Horizontal Moving Content */}
        <motion.div style={{ x }} className="flex gap-0">
          {modules.map((item) => (
            <div key={item.id} className="relative h-screen w-screen flex-shrink-0 flex items-center justify-center px-10 md:px-20">
              
              <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                
                {/* Text Content Area */}
                <div className="space-y-6">
                  <span className={`text-xs font-black tracking-[0.3em] uppercase ${item.color}`}>
                    {item.tag}
                  </span>
                  <h2 className="text-4xl md:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tight">
                    {item.title}
                  </h2>
                  <p className="text-lg text-slate-500 leading-relaxed max-w-lg">
                    {item.desc}
                  </p>
                </div>

                {/* Image/UI Preview Area */}
                <div className="relative">
                   <div className="aspect-video bg-slate-100 rounded-[32px] overflow-hidden border-[12px] border-slate-50 shadow-2xl relative z-10">
                      <img 
                        src={item.image} 
                        alt={item.title}
                        className="w-full h-full object-cover mix-blend-multiply opacity-80"
                      />
                   </div>
                   {/* Decorative Rope/Cable SVG (Positioned behind image) */}
                   <div className="absolute -top-10 -left-10 w-full h-full -z-10 opacity-20">
                      <svg viewBox="0 0 400 400" className="w-64 h-64">
                         <path 
                           d="M0,200 C100,100 300,300 400,200" 
                           stroke="orange" 
                           strokeWidth="20" 
                           fill="none" 
                           strokeLinecap="round" 
                         />
                      </svg>
                   </div>
                </div>

              </div>

            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ModularVision;