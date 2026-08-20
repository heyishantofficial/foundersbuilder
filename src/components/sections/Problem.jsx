import React from 'react';
import { AlertCircle, HelpCircle, Layers } from 'lucide-react';

export default function Problem() {
  return (
    <section id="approach" className="py-24 px-6 relative border-t border-white/5 bg-slate-950">
      <div className="max-w-5xl mx-auto text-center space-y-12">
        {/* Section tag */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-amber-500/30 text-amber-400 text-xs font-mono uppercase tracking-wider">
          <AlertCircle className="w-3.5 h-3.5" />
          <span>The Core Dilemma</span>
        </div>

        {/* Large Statement */}
        <div className="space-y-6">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-slate-100 tracking-tight leading-tight">
            Your expertise isn't the problem.<br />
            <span className="text-gradient-gold">Nobody knows it exists.</span>
          </h2>
          <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto font-light leading-relaxed">
            Most founders, doctors, lawyers, and experts don't need more knowledge. You already possess years of valuable insights. You simply need a systematic machine to translate what you know into organic content that demands attention.
          </p>
        </div>

        {/* Problem Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
          <div className="glass-panel glass-panel-hover p-8 rounded-2xl text-left border border-white/10 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <HelpCircle className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-xl text-white">Unclear Content Territory</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              You know a lot, but when it's time to record or write, you don't know which 5% of your knowledge will actually resonate with your audience.
            </p>
          </div>

          <div className="glass-panel glass-panel-hover p-8 rounded-2xl text-left border border-white/10 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-xl text-white">Fragmented Execution</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Inconsistent posts, random video editing agencies who don't understand your domain, and empty social media calendars that yield zero revenue.
            </p>
          </div>

          <div className="glass-panel glass-panel-hover p-8 rounded-2xl text-left border border-white/10 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-xl text-white">Fear of Gimmicks</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              You refuse to dance on TikTok or post generic motivational fluff. You require high-authority, editorial content that respects your professional status.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
