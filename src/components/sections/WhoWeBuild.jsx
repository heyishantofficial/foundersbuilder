import React, { useState } from 'react';
import { Rocket, Stethoscope, Scale, Lightbulb, CheckCircle2, ArrowRight } from 'lucide-react';

export default function WhoWeBuild({ onSelectArchetype }) {
  const [activeTab, setActiveTab] = useState(0);

  const archetypes = [
    {
      id: 'founder',
      title: 'FOUNDERS',
      subtitle: 'Built something worth talking about.',
      icon: Rocket,
      color: 'from-amber-500 to-orange-600',
      borderColor: 'border-amber-500/40',
      description: 'You are scaling a company, but your personal voice online is invisible. We extract your operational battle scars, company vision, and contrarian industry POVs into content that attracts investors, talent, and tier-one clients.',
      keyContent: [
        'Strategic Founder POV Essays',
        'Behind-the-Scenes Building Reels',
        'Contrarian Industry Playbooks'
      ]
    },
    {
      id: 'doctor',
      title: 'DOCTORS',
      subtitle: 'Knows things people need to understand.',
      icon: Stethoscope,
      color: 'from-cyan-500 to-blue-600',
      borderColor: 'border-cyan-500/40',
      description: 'You possess deep medical expertise that patients desperately need. We build clean, evidence-based educational content that debunks skincare/medical myths and fills your clinic waitlist.',
      keyContent: [
        'Evidence-Based Myth Busting',
        'Procedure & Treatment Explanations',
        'Patient Q&A Masterclasses'
      ]
    },
    {
      id: 'lawyer',
      title: 'LAWYERS',
      subtitle: 'Has a perspective people need explained.',
      icon: Scale,
      color: 'from-indigo-500 to-purple-600',
      borderColor: 'border-indigo-500/40',
      description: 'Legal knowledge is complex and intimidating. We translate your high-stakes legal insights into accessible, high-authority thought leadership that establishes corporate retainers.',
      keyContent: [
        'Real-world Lawsuit Teardowns',
        'Founder Contract Protection Guides',
        'Regulatory Trend Commentary'
      ]
    },
    {
      id: 'expert',
      title: 'EXPERTS',
      subtitle: 'Has years of knowledge sitting in their head.',
      icon: Lightbulb,
      color: 'from-emerald-500 to-teal-600',
      borderColor: 'border-emerald-500/40',
      description: 'Architects, consultants, authors, finance leaders, and industry specialists. We take your decade of domain mastery and package it into recognizable organic media.',
      keyContent: [
        'Domain Framework Masterclasses',
        'Industry Trend Forecasts',
        'Deep-dive Strategic Analyses'
      ]
    }
  ];

  return (
    <section id="who-we-build" className="py-24 px-6 relative border-t border-white/5 bg-slate-950">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-widest block">
            Target Audience Architecture
          </span>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-white">
            You're already interesting.<br />
            <span className="text-slate-400">We make you recognizable.</span>
          </h2>
        </div>

        {/* Tab Selector Buttons */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {archetypes.map((arch, idx) => {
            const Icon = arch.icon;
            const isActive = activeTab === idx;
            return (
              <button
                key={arch.id}
                onClick={() => setActiveTab(idx)}
                className={`p-6 rounded-2xl text-left transition-all duration-300 relative border ${
                  isActive
                    ? 'glass-panel border-cyan-400/60 shadow-xl shadow-cyan-500/10 scale-[1.02]'
                    : 'glass-panel border-white/5 hover:border-white/20'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${arch.color} flex items-center justify-center text-white mb-4 shadow-lg`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-bold text-lg text-white tracking-wide">{arch.title}</h3>
                <p className="text-xs text-slate-400 mt-1 line-clamp-1">{arch.subtitle}</p>
              </button>
            );
          })}
        </div>

        {/* Active Tab Showcase Detail Box */}
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
              <span>Profile Archetype 0{activeTab + 1}</span>
            </div>

            <h3 className="text-3xl font-heading font-bold text-white">
              {archetypes[activeTab].title}
            </h3>

            <p className="text-base text-slate-300 font-light leading-relaxed">
              {archetypes[activeTab].description}
            </p>

            <div className="space-y-3 pt-2">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400 block">
                Primary Content Outputs
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {archetypes[activeTab].keyContent.map((item, i) => (
                  <div key={i} className="p-3 rounded-xl bg-slate-900/60 border border-white/5 flex items-start gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <a
                href="#generator"
                className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-cyan-400 hover:text-cyan-300 tracking-wider uppercase group"
              >
                <span>Generate Content Ideas for this archetype</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm aspect-square rounded-2xl glass-panel border border-white/10 p-8 flex flex-col justify-between overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-indigo-500/10 opacity-50 group-hover:opacity-100 transition-opacity" />
              
              <div className="z-10 flex items-center justify-between">
                <span className="text-xs font-mono text-cyan-400">STATUS: ACTIVE</span>
                <span className="text-xs font-mono text-slate-500">AUTHORITY ENGINE</span>
              </div>

              <div className="z-10 text-center space-y-2">
                <span className="font-heading font-extrabold text-4xl text-white block">
                  {archetypes[activeTab].title.slice(0, -1)}
                </span>
                <span className="text-xs text-slate-400 block">Personal Brand Eco-System</span>
              </div>

              <div className="z-10 p-3 rounded-xl bg-slate-900/80 border border-white/10 text-center">
                <span className="text-xs font-mono text-emerald-400">Positioning Secured ✓</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
