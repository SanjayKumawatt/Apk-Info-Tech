import React from 'react';
import { Link } from 'react-router-dom';

import logo from "../assets/logo.png"


const Footer = () => {
  return (
    <footer className="w-full bg-[#f8faff] py-32 px-8 md:px-16 lg:px-32 border-t border-slate-100">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-32 items-start">

        {/* Left Section: Identity & Full Registered Address */}
        <div className="space-y-8">
          <div className="space-y-3 flex gap-2">
            <img src={logo} className='h-12' alt="" />
            <h2 className="text-blue-600 font-black uppercase tracking-[0.2em] text-sm md:text-xl leading-tight">
              APK INFOTECH IT SOLUTIONS PRIVATE LIMITED
            </h2>
          </div>
          <div className="w-20 h-1 bg-blue-100 rounded-full"></div>

          <div className="text-slate-500 text-base md:text-lg leading-relaxed space-y-2 font-medium">
            <p>P.no. 65, 5th St, Ram Nagar</p>
            <p>Mannivakkam, Kanchipuram</p>
            <p>Chinglepet, Tamil Nadu</p>
            <p>India, 600048.</p>
          </div>


        </div>

        {/* Right Section: Connect & Compliance */}
        <div className="md:text-right flex flex-col md:items-end justify-between h-full space-y-12">
          <div className="space-y-4">
            <h3 className="font-black text-slate-900 uppercase tracking-[0.25em] text-sm mb-6">
              CONNECT WITH US
            </h3>

            <div className="space-y-3">
              <p className="text-slate-600 text-base md:text-lg">
                <span className="text-slate-400 text-sm uppercase tracking-widest mr-2">Email:</span>
                <Link to={"/contact"} className="font-bold hover:text-blue-600 transition-all border-b-2 border-transparent hover:border-blue-100">
                  contact@apk-infotech-sol.in
                </Link>
              </p>

              <p className="text-slate-600 text-base md:text-lg">
                <span className="text-slate-400 text-sm uppercase tracking-widest mr-2">Network:</span>
                <span className="font-bold">apk-infotech-sol.in</span>
              </p>
            </div>
          </div>

          {/* Copyright & Combined Legal Information */}
          <div className="pt-12 flex flex-col md:items-end gap-4 border-t border-slate-100 w-full md:w-auto">
            <span className="text-slate-400 text-sm font-medium tracking-tight">
              © 2026 APK INFOTECH IT SOLUTIONS PRIVATE LIMITED
            </span>

          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;