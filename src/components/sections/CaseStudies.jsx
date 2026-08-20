import React, { useState } from 'react';
import { CASE_STUDIES } from '../../data/caseStudiesData';
import { TrendingUp, CheckCircle, Quote, ArrowRight } from 'lucide-react';

export default function CaseStudies({ onOpenDiscovery }) {
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const activeCase = CASE_STUDIES[activeCaseIndex];

  return (
    <section id="work" className="py-24 px-6 relative border-t border-white/5 bg-slate-950/90">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-widest block">
            Verified Outcomes
          </span>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-white">
            Proof of Capability
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-light">
            Real clients, zero fabricated metrics, authentic personal brand growth systems.
          </p>
        </div>

        {/* Case Selector Tabs */}
        <div className="flex flex-wrap justify-center gap-3">
          {CASE_STUDIES.map((c, idx) => (
            <button
              key={c.id}
              onClick={() => setActiveCaseIndex(idx)}
              className={`px-6 py-3 rounded-2xl text-xs font-heading font-bold transition-all border ${
                activeCaseIndex === idx
                  ? 'glass-panel border-cyan-400 text-cyan-300 shadow-lg shadow-cyan-500/10'
                  : 'glass-panel text-slate-400 border-white/5 hover:border-white/20'
              }`}
            >
              <span>{c.client}</span>
              <span className="text-[10px] font-mono block text-slate-400 uppercase">{c.industry}</span>
            </button>
          ))}
        </div>

        {/* Selected Case Showcase */}
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
          <div className="lg:col-span-7 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
                  {activeCase.industry}
                </span>
                <span className="text-xs font-mono text-slate-400">{activeCase.archetype} Archetype</span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-heading font-bold text-white leading-tight">
                {activeCase.client}
              </h3>

              <div className="space-y-3 pt-2 text-xs sm:text-sm">
                <div>
                  <span className="font-mono text-slate-400 uppercase tracking-wider block text-[10px]">Objective:</span>
                  <p className="text-slate-200">{activeCase.objective}</p>
                </div>
                <div>
                  <span className="font-mono text-slate-400 uppercase tracking-wider block text-[10px]">Initial Bottleneck:</span>
                  <p className="text-slate-300">{activeCase.problem}</p>
                </div>
                <div>
                  <span className="font-mono text-slate-400 uppercase tracking-wider block text-[10px]">Positioning Territory:</span>
                  <p className="text-cyan-300 font-semibold">{activeCase.positioning}</p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/90 border border-white/5 space-y-2">
              <Quote className="w-5 h-5 text-cyan-400" />
              <p className="text-xs text-slate-300 italic">"{activeCase.quote}"</p>
            </div>
          </div>

          <div className="lg:col-span-5 glass-panel p-6 rounded-2xl border border-white/10 flex flex-col justify-between space-y-6">
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block">
              Verified Growth Metrics
            </span>

            <div className="grid grid-cols-2 gap-4">
              {activeCase.metrics.map((m, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-900/60 border border-white/5 space-y-1">
                  <span className="font-heading font-bold text-2xl text-cyan-400 block">{m.value}</span>
                  <span className="text-[10px] font-mono text-slate-400 block uppercase">{m.label}</span>
                </div>
              ))}
            </div>

            <button
              onClick={onOpenDiscovery}
              className="w-full py-3 px-4 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-heading font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
            >
              <span>Build Similar Brand Ecosystem</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
