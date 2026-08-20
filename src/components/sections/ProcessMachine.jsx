import React, { useState } from 'react';
import { Search, Target, Video, Share2, TrendingUp, CheckCircle2 } from 'lucide-react';

export default function ProcessMachine() {
  const [activeStage, setActiveStage] = useState(0);

  const stages = [
    {
      title: 'DISCOVER',
      subtitle: 'Extracting Raw Knowledge',
      icon: Search,
      color: 'from-purple-500 to-indigo-600',
      bullets: [
        'Uncover contrarian opinions and industry insights',
        'Extract founding stories and client transformation cases',
        'Map out your authentic voice and personality traits'
      ]
    },
    {
      title: 'POSITION',
      subtitle: 'Defining Your Content Territory',
      icon: Target,
      color: 'from-cyan-500 to-blue-600',
      bullets: [
        'Establish what you should be universally recognized for',
        'Define core target audience segments and platforms',
        'Create bespoke content pillars and tone of voice guides'
      ]
    },
    {
      title: 'CREATE',
      subtitle: 'Full-Scale Scripting & Shoot Direction',
      icon: Video,
      color: 'from-amber-500 to-orange-600',
      bullets: [
        'Script high-retention hooks and viral structures',
        'Direct monthly 45-minute remote or on-site shoots',
        'Edit cinematic Reels, Shorts, and LinkedIn long-form'
      ]
    },
    {
      title: 'DISTRIBUTE',
      subtitle: 'Omnichannel Publishing & Packaging',
      icon: Share2,
      color: 'from-emerald-500 to-teal-600',
      bullets: [
        'Format content specifically for LinkedIn, IG, and YouTube',
        'Craft high-click copy, carousels, and custom thumbnails',
        'Manage schedule and engage with initial audience comments'
      ]
    },
    {
      title: 'ITERATE',
      subtitle: 'Data-Driven Growth Optimization',
      icon: TrendingUp,
      color: 'from-rose-500 to-pink-600',
      bullets: [
        'Analyze watch time, retention curves, and inbound leads',
        'Refine topic angles based on audience performance data',
        'Double down on top-performing content formats monthly'
      ]
    }
  ];

  return (
    <section id="content-machine" className="py-24 px-6 relative border-t border-white/5 bg-slate-950">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-widest block">
            System Mechanics
          </span>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-white">
            We build the machine behind your personal brand.
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-light">
            You spend 45 minutes a month on recording. We execute the rest.
          </p>
        </div>

        {/* 5 Stage Horizontal Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {stages.map((stage, idx) => {
            const Icon = stage.icon;
            const isActive = activeStage === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveStage(idx)}
                className={`p-5 rounded-2xl text-left transition-all border ${
                  isActive
                    ? 'glass-panel border-cyan-400/60 shadow-lg shadow-cyan-500/10 scale-[1.03]'
                    : 'glass-panel border-white/5 hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-tr ${stage.color} flex items-center justify-center text-white`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">STAGE 0{idx + 1}</span>
                </div>
                <h3 className="font-heading font-bold text-sm text-white tracking-wider">{stage.title}</h3>
                <p className="text-[11px] text-slate-400 truncate mt-0.5">{stage.subtitle}</p>
              </button>
            );
          })}
        </div>

        {/* Active Stage Details */}
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
              <span>Stage 0{activeStage + 1} Blueprint</span>
            </div>

            <h3 className="text-3xl font-heading font-bold text-white">
              {stages[activeStage].title}: <span className="text-cyan-400">{stages[activeStage].subtitle}</span>
            </h3>

            <div className="space-y-4 pt-2">
              {stages[activeStage].bullets.map((bullet, i) => (
                <div key={i} className="flex items-start gap-3 text-sm text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-sm p-6 rounded-2xl glass-panel border border-white/10 space-y-4 text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500 to-indigo-600 mx-auto flex items-center justify-center text-white shadow-xl shadow-cyan-500/20">
                {React.createElement(stages[activeStage].icon, { className: 'w-8 h-8' })}
              </div>
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block">
                {stages[activeStage].title} ENGINE
              </span>
              <p className="text-xs text-slate-400 font-light">
                Continuous operational execution ensuring zero friction for the expert.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
