import React from 'react';
import { Sparkles, ArrowUpRight } from 'lucide-react';

export default function Footer({ onOpenDiscovery }) {
  return (
    <footer className="relative border-t border-white/10 bg-slate-950 text-slate-400 py-16 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
        {/* Brand Statement */}
        <div className="md:col-span-5 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-heading font-bold text-2xl text-white">
              VibeBrand<span className="text-cyan-400">.</span>
            </span>
          </div>
          <p className="text-xl font-heading text-slate-200 leading-snug">
            You know things.<br />
            <span className="text-cyan-400 font-bold">We make people care.</span>
          </p>
          <p className="text-xs text-slate-400 max-w-md leading-relaxed">
            We turn expertise, stories and opinions into organic content that builds recognizable personal brands for founders, doctors, lawyers, and industry leaders.
          </p>
        </div>

        {/* Links */}
        <div className="md:col-span-3 space-y-3">
          <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-200 mb-4">
            Navigation
          </h4>
          <ul className="space-y-2 text-xs">
            <li><a href="#approach" className="hover:text-cyan-400 transition-colors">Our Philosophy</a></li>
            <li><a href="#who-we-build" className="hover:text-cyan-400 transition-colors">Who We Build</a></li>
            <li><a href="#content-machine" className="hover:text-cyan-400 transition-colors">The Content Machine</a></li>
            <li><a href="#content-lab" className="hover:text-cyan-400 transition-colors">Virtual Studio Lab</a></li>
            <li><a href="#work" className="hover:text-cyan-400 transition-colors">Case Studies</a></li>
            <li><a href="#packages" className="hover:text-cyan-400 transition-colors">Packages</a></li>
          </ul>
        </div>

        <div className="md:col-span-4 space-y-4 glass-panel p-6 rounded-2xl border border-white/10">
          <h4 className="text-sm font-heading font-semibold text-white">
            Ready to build your personal brand?
          </h4>
          <p className="text-xs text-slate-400">
            Book a 20-minute strategic positioning conversation with our agency leads.
          </p>
          <button
            onClick={onOpenDiscovery}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-semibold text-xs hover:brightness-110 transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
          >
            <span>Schedule Discovery Call</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <p>© {new Date().getFullYear()} VibeBrand Agency. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-slate-300">LinkedIn</a>
          <a href="#" className="hover:text-slate-300">Instagram</a>
          <a href="#" className="hover:text-slate-300">YouTube</a>
          <a href="#" className="hover:text-slate-300">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}
