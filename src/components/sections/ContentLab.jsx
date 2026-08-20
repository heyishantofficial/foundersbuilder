import React, { useState } from 'react';
import { Camera, FileText, Brain, Sliders, Smartphone, BarChart3, Check } from 'lucide-react';

export default function ContentLab() {
  const [activeModule, setActiveModule] = useState(0);

  const labModules = [
    {
      id: 'camera',
      title: 'Production Studio',
      icon: Camera,
      tagline: '4K Cinema Lighting & Direction',
      description: 'We direct your monthly remote or studio recording sessions with professional lighting grids, vocal pacing queues, and teleprompter setup.'
    },
    {
      id: 'script',
      title: 'Storytelling Engine',
      icon: FileText,
      tagline: 'High-Retention Scriptwriting',
      description: 'Every script begins with a psychological hook designed to stop scrolling within the first 1.5 seconds.'
    },
    {
      id: 'strategy',
      title: 'Positioning Brain',
      icon: Brain,
      tagline: 'Domain Positioning Architecture',
      description: 'We map out your core content pillars ensuring every video directly builds authority in your specific niche.'
    },
    {
      id: 'timeline',
      title: 'Post-Production Lab',
      icon: Sliders,
      tagline: 'Editorial Pacing & Graphics',
      description: 'Custom sound design, editorial transitions, brand-color typography, and motion graphic overlays.'
    },
    {
      id: 'phone',
      title: 'Omnichannel Distribution',
      icon: Smartphone,
      tagline: 'Platform Native Packaging',
      description: 'Optimized formatting for LinkedIn carousels, Instagram Reels, YouTube Shorts, and X threads.'
    },
    {
      id: 'analytics',
      title: 'Iteration Dashboard',
      icon: BarChart3,
      tagline: 'Retention & Lead Attribution',
      description: 'We track watch time curves, comment sentiment, and direct inbound booking conversions to refine future content.'
    }
  ];

  return (
    <section id="content-lab" className="py-24 px-6 relative border-t border-white/5 bg-slate-950">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-widest block">
            Virtual Production Environment
          </span>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-white">
            The Content Lab
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-light">
            Explore the 6 core components of our high-yield personal brand studio.
          </p>
        </div>

        {/* 6 Grid Module Buttons */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {labModules.map((mod, idx) => {
            const Icon = mod.icon;
            const isActive = activeModule === idx;
            return (
              <button
                key={mod.id}
                onClick={() => setActiveModule(idx)}
                className={`p-5 rounded-2xl text-center transition-all border ${
                  isActive
                    ? 'glass-panel border-cyan-400/80 shadow-lg shadow-cyan-500/20 scale-[1.05]'
                    : 'glass-panel border-white/5 hover:border-white/20'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center text-cyan-400 mx-auto mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="font-heading font-bold text-xs text-white block">
                  {mod.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Module Showcase */}
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-4xl mx-auto">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider block">
              MODULE 0{activeModule + 1} ACTIVE
            </span>
            <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white">
              {labModules[activeModule].title}
            </h3>
            <p className="text-cyan-300 font-mono text-xs font-semibold">
              {labModules[activeModule].tagline}
            </p>
            <p className="text-slate-300 text-sm font-light leading-relaxed">
              {labModules[activeModule].description}
            </p>
          </div>

          <div className="lg:col-span-4 flex justify-center">
            <div className="w-32 h-32 rounded-2xl bg-gradient-to-tr from-cyan-500/20 to-indigo-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shadow-xl">
              {React.createElement(labModules[activeModule].icon, { className: 'w-12 h-12' })}
            </div>
          </div>
        </div>

        <div className="text-center">
          <p className="text-xs font-mono text-slate-400">
            * Every piece of content starts with strategy before aesthetics.
          </p>
        </div>
      </div>
    </section>
  );
}
