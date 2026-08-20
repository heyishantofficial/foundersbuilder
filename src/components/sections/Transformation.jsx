import React from 'react';
import { Brain, Sparkles, Lightbulb, Compass, Film, Repeat, Users, Award, ChevronRight } from 'lucide-react';

export default function Transformation() {
  const steps = [
    { label: 'EXPERT', icon: Brain, color: 'text-purple-400', desc: 'Raw Domain Knowledge' },
    { label: 'POSITIONING', icon: Compass, color: 'text-indigo-400', desc: 'Distinct Content Territory' },
    { label: 'IDEAS', icon: Lightbulb, color: 'text-amber-400', desc: 'Strategic Hook Concepts' },
    { label: 'STORIES', icon: Sparkles, color: 'text-cyan-400', desc: 'Scripted Narratives' },
    { label: 'CONTENT', icon: Film, color: 'text-sky-400', desc: '4K Production & Edit' },
    { label: 'CONSISTENCY', icon: Repeat, color: 'text-blue-400', desc: 'Weekly Multi-Platform Publish' },
    { label: 'AUDIENCE', icon: Users, color: 'text-emerald-400', desc: 'Engaged Community' },
    { label: 'AUTHORITY', icon: Award, color: 'text-gold-400', desc: 'Industry Recognition' }
  ];

  return (
    <section className="py-24 px-6 relative border-t border-white/5 bg-slate-950/80">
      <div className="max-w-7xl mx-auto space-y-16 text-center">
        <div className="space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-widest block">
            System Transformation
          </span>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-white">
            The Personal Brand Ecosystem
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-light">
            How we transform invisible expertise into an authoritative digital footprint step by step.
          </p>
        </div>

        {/* Step Flow Pipeline */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={idx} className="relative group">
                <div className="glass-panel p-5 rounded-2xl border border-white/10 hover:border-cyan-400/50 transition-all flex flex-col items-center space-y-3 h-full justify-between">
                  <div className="w-8 h-8 rounded-full bg-slate-900 border border-white/10 flex items-center justify-center text-xs font-mono text-slate-400">
                    0{idx + 1}
                  </div>
                  <Icon className={`w-6 h-6 ${step.color} group-hover:scale-110 transition-transform`} />
                  <span className="font-heading font-bold text-xs text-white tracking-wider">
                    {step.label}
                  </span>
                  <span className="text-[10px] text-slate-400 leading-tight">
                    {step.desc}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
