import React from 'react';
import { motion } from 'framer-motion';

const CoreThesis = () => {
  return (
    <section id="vision" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-sm font-black tracking-widest text-blue-600 uppercase mb-6">
              The Core Thesis
            </h2>
            <p className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
              The gap between software capability and classroom reality has never been wider.
            </p>
          </div>
          <div className="space-y-8">
            <p className="text-xl text-slate-600 leading-relaxed">
              APK INFOTECH IT SOLUTIONS PRIVATE LIMITED was established with a singular objective: to architect digital infrastructure that understands the nuances of Indian education. We believe that software should not just be a tool, but an intelligent layer that scales with the institution.
            </p>
            <div className="p-8 bg-white border-l-4 border-blue-600 rounded-r-2xl shadow-sm">
              <p className="text-slate-500 italic mb-4">
                "Our engineering philosophy is built on the principle of 'Pedagogy First'. Every line of code we write is designed to serve the learner before the system."
              </p>
              <p className="text-sm font-bold text-slate-900 uppercase tracking-tighter">
                Early-Stage Startup • Tamil Nadu, India
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoreThesis;