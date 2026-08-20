import React from 'react';
import { ArrowRight, Sparkles, Calendar } from 'lucide-react';

export default function FinalCTA({ onOpenDiscovery, onOpenAssessment }) {
  return (
    <section className="py-32 px-6 relative border-t border-white/5 bg-slate-950 overflow-hidden text-center">
      {/* Background glow matrix */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-4xl mx-auto space-y-10 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-cyan-500/30 text-cyan-300 text-xs font-mono font-medium">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span>The Next Step</span>
        </div>

        <h2 className="text-4xl sm:text-6xl font-heading font-extrabold text-white tracking-tight leading-tight">
          Your expertise deserves<br />
          <span className="text-gradient-cyan">an audience.</span>
        </h2>

        <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
          Let's turn what you know into something people remember. Book a 20-minute strategy call to map your content positioning.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={onOpenDiscovery}
            className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 text-slate-950 font-heading font-bold text-base hover:scale-105 transition-all shadow-2xl shadow-cyan-500/30 flex items-center justify-center gap-3"
          >
            <Calendar className="w-5 h-5" />
            <span>Book a Conversation</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            onClick={onOpenAssessment}
            className="w-full sm:w-auto px-8 py-5 rounded-2xl glass-panel text-slate-200 font-heading font-semibold text-base border border-white/10 hover:border-cyan-400/40"
          >
            Take 60-Sec Brand Audit
          </button>
        </div>

        <div className="pt-8 text-xs font-mono text-slate-500">
          * Zero commitment required. Strategy session only.
        </div>
      </div>
    </section>
  );
}
