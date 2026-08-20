import React from 'react';
import { Check, ArrowRight, Sparkles } from 'lucide-react';

export default function Packages({ onOpenDiscovery }) {
  const tiers = [
    {
      name: 'BUILD',
      subtitle: 'For professionals starting from zero.',
      outcome: 'Establish Core Positioning & Foundational Assets',
      features: [
        'Brand Positioning Architecture',
        'Defined Content Pillars & Voice Guide',
        'Initial 8 Strategic Video Scripts',
        'Single 45-min Remote Shoot Direction',
        'Edited Reels & LinkedIn Formats',
        'Distribution Playbook'
      ],
      popular: false,
      cta: 'Start Building'
    },
    {
      name: 'GROW',
      subtitle: 'For professionals building consistent visibility.',
      outcome: 'Consistent Monthly Organic Growth Engine',
      features: [
        'Everything in BUILD',
        'Monthly Content Strategy & Planning',
        '16 Produced & Edited Short-Form Reels/Shorts',
        '4 LinkedIn Deep-Dive Carousels / Articles',
        'Multi-Platform Publishing & Scheduling',
        'Monthly Iteration Analytics Report'
      ],
      popular: true,
      cta: 'Scale Visibility'
    },
    {
      name: 'AUTHORITY',
      subtitle: 'For founders & experts who want to dominate their niche.',
      outcome: 'Complete Omnichannel Dominance & Keynote Voice',
      features: [
        'Full Personal Brand Eco-System',
        '30 High-Retention Video Assets / Month',
        'Dedicated Creative Director & Scriptwriter',
        'YouTube Essay Scripting & Edit',
        'Direct PR & Keynote Pitch Assets',
        'Weekly Metric Optimization Sprints'
      ],
      popular: false,
      cta: 'Claim Authority'
    }
  ];

  return (
    <section id="packages" className="py-24 px-6 relative border-t border-white/5 bg-slate-950">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-widest block">
            Outcome-Oriented Engagement
          </span>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-white">
            Choose Your Growth Level
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-light">
            We focus on outcomes and category positioning rather than generic hourly tasks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {tiers.map((tier, idx) => (
            <div
              key={tier.name}
              className={`glass-panel p-8 rounded-3xl border transition-all relative flex flex-col justify-between space-y-8 ${
                tier.popular
                  ? 'border-cyan-400 shadow-2xl shadow-cyan-500/15 scale-105 bg-slate-900/90'
                  : 'border-white/10 hover:border-white/20'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 text-[10px] font-heading font-extrabold uppercase tracking-widest shadow-lg">
                  Most Popular
                </div>
              )}

              <div className="space-y-6 text-left">
                <div>
                  <h3 className="font-heading font-extrabold text-2xl text-white tracking-wide">{tier.name}</h3>
                  <p className="text-xs text-slate-400 mt-1">{tier.subtitle}</p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-white/5">
                  <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider block">Target Outcome:</span>
                  <span className="text-xs font-semibold text-slate-200 block mt-0.5">{tier.outcome}</span>
                </div>

                <div className="space-y-3 pt-2">
                  <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block">Included Deliverables:</span>
                  {tier.features.map((f, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                      <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={onOpenDiscovery}
                className={`w-full py-3.5 px-4 rounded-xl font-heading font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                  tier.popular
                    ? 'bg-cyan-400 hover:bg-cyan-300 text-slate-950 shadow-lg shadow-cyan-500/25'
                    : 'glass-panel text-slate-200 hover:text-white border border-white/10'
                }`}
              >
                <span>{tier.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
