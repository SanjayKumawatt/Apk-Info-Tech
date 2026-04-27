import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Target, Lightbulb, Compass, ArrowRight, ShieldCheck, Cpu, Network, Layout, Database } from 'lucide-react';

const Vision = () => {
  return (
    <div className="bg-white min-h-screen pt-32 pb-20 selection:bg-blue-100 selection:text-blue-600">
      
      {/* SECTION 1: THE PERSPECTIVE (Industry Observation Opening) */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="max-w-5xl">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-blue-600 font-black text-[11px] tracking-[0.4em] uppercase mb-8 block"
          >
            The Perspective
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-[90px] font-black text-slate-900 tracking-tighter leading-[0.85] mb-12"
          >
            Addressing the friction in <span className="text-slate-400">institutional growth.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-3xl text-slate-500 leading-relaxed font-medium max-w-4xl"
          >
            Most educational tools today are designed as independent islands of data. This fragmentation forces institutions to spend more time managing software than delivering education. APK INFOTECH IT SOLUTIONS PRIVATE LIMITED is being built to solve this structural friction through a unified intelligence layer.
          </motion.p>
        </div>
      </section>

      {/* SECTION 2: THE MANDATE (Mandatory Incorporation Block) */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="bg-slate-950 rounded-[60px] p-12 md:p-24 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] pointer-events-none" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl font-black mb-8 tracking-tight">An Engineering Mandate for 2026</h2>
              <p className="text-slate-400 text-xl leading-relaxed mb-10">
                APK INFOTECH IT SOLUTIONS PRIVATE LIMITED was incorporated in Tamil Nadu, India. As a fresh entity, we are not tasked with maintaining outdated systems. Our mandate is to architect a next-generation framework from a clean slate-focusing exclusively on the requirements of modern academic workflows.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4 p-6 bg-white/5 rounded-3xl border border-white/10">
                  <div className="p-3 bg-blue-600 rounded-2xl"><Compass className="text-white" size={24} /></div>
                  <div>
                    <span className="block text-blue-400 text-[10px] font-black uppercase tracking-widest mb-1">Registered Entity</span>
                    <span className="text-lg font-bold">APK INFOTECH IT SOLUTIONS PRIVATE LIMITED</span>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-6 bg-white/5 rounded-3xl border border-white/10">
                  <div className="p-3 bg-slate-800 rounded-2xl"><Database className="text-white" size={24} /></div>
                  <div>
                    <span className="block text-blue-400 text-[10px] font-black uppercase tracking-widest mb-1">Corporate HQ</span>
                    <span className="text-sm font-medium text-slate-300 italic">P.no. 65, 5th St, Ram Nagar, Mannivakkam, Kanchipuram, Chinglepet, Tamil Nadu, 600048</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="aspect-[3/4] bg-white/5 rounded-[40px] border border-white/10 overflow-hidden relative group">
                 <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity" alt="Engineering" />
              </div>
              <div className="aspect-[3/4] bg-white/5 rounded-[40px] border border-white/10 mt-12 overflow-hidden relative group">
                 <img src="https://images.pexels.com/photos/8926406/pexels-photo-8926406.jpeg" className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity" alt="Infrastructure" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: THE ARCHITECTURE PILLARS (Detailed Features) */}
      <section className="max-w-7xl mx-auto px-6 mb-40">
        <div className="mb-20 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Our Core Engineering Focus</h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">We are concentrating our development efforts on three foundational pillars that will aim to redefine institutional efficiency.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            {
              icon: Cpu,
              title: "Adaptive Data Fabric",
              desc: "We are developing a unified data fabric designed to bridge student performance with institutional planning. When launched, this framework will aim to ensure that information flows seamlessly across all administrative layers."
            },
            {
              icon: ShieldCheck,
              title: "Governance-First Design",
              desc: "Security is being engineered into our architecture from day one. We are committed to applying robust security measures upon our official launch, ensuring role-aware access and total institutional data control."
            },
            {
              icon: Layout,
              title: "Modular Interface Systems",
              desc: "Our platform is being built to be modular. This design intent will allow institutions to scale their digital requirements at their own pace-without the need for complex, heavy-handed system overhauls."
            }
          ].map((item, i) => (
            <div key={i} className="group p-12 bg-[#f8faff] rounded-[50px] border border-blue-50 hover:bg-white hover:shadow-2xl transition-all duration-500">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-10 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <item.icon size={30} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">{item.title}</h3>
              <p className="text-slate-500 text-lg leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: THE FUTURE COMMITMENT */}
      <section className="max-w-6xl mx-auto px-6 mb-40 relative">
        <div className="absolute inset-0 bg-blue-50 rounded-[80px] -z-10 transform -rotate-1" />
        <div className="py-24 px-12 md:px-24 text-center space-y-12">
          <div className="flex justify-center gap-2 mb-4">
             <div className="h-1 w-12 bg-blue-600 rounded-full" />
             <div className="h-1 w-4 bg-blue-200 rounded-full" />
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter leading-none">
            Building for the next <span className="text-blue-600">century of education.</span>
          </h2>
          <p className="text-xl md:text-2xl text-slate-500 max-w-3xl mx-auto leading-relaxed italic">
            "Our vision is not just to provide a software tool, but to architect a reliable digital foundation that empowers institutions to focus on their primary mission: pedagogy."
          </p>
          <div className="pt-10">
            <Link 
              to="/contact" 
              className="inline-flex items-center gap-4 bg-slate-950 text-white px-12 py-6 rounded-3xl font-black text-sm uppercase tracking-[0.2em] hover:bg-blue-600 transition-all shadow-2xl"
            >
              Start the Dialogue <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 5: CONTACT SUMMARY (Required visibility) */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
         <div className="pt-20 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-12 text-slate-400 uppercase font-black text-[10px] tracking-[0.3em]">
            <div>
               Registration: APK INFOTECH IT SOLUTIONS PRIVATE LIMITED
            </div>
            <div className="md:text-right">
               Email: contact@apk-infotech-sol.in
            </div>
         </div>
      </section>

    </div>
  );
};

export default Vision;