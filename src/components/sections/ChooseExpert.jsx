import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function ChooseExpert() {
  const [selectedExpert, setSelectedExpert] = useState('founder');

  const flows = {
    founder: [
      'Founder Story & Origins',
      'Industry POV & Predictions',
      'Operational Lessons & Mistakes',
      'Company Scale Journey',
      'Contrarian Hiring & Ops Ideas',
      'Enduring Founder Brand'
    ],
    doctor: [
      'Medical Domain Expertise',
      'Patient FAQ Demystification',
      'Clinical Myth Busting',
      'Complex Science Simplified',
      'Authentic Human Perspective',
      'Patient & Community Trust'
    ],
    lawyer: [
      'Deep Legal Specialization',
      'Real-world High Stakes Cases',
      'Common Founder Legal Pitfalls',
      'Regulatory Change Analysis',
      'Clear Jargon-Free Guidance',
      'Corporate Retainer Authority'
    ],
    expert: [
      'Decade of Domain Mastery',
      'Proprietary Frameworks',
      'Industry Trend Commentary',
      'Deep-dive Methodologies',
      'Actionable Insights',
      'Recognized Keynote Voice'
    ]
  };

  return (
    <section className="py-24 px-6 relative border-t border-white/5 bg-slate-950/90">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-widest block">
            Custom Content Roadmap
          </span>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-white">
            Let's see what your expertise could become.
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-light">
            Select your professional domain to preview your tailored content roadmap.
          </p>
        </div>

        {/* Domain Selector Buttons */}
        <div className="flex flex-wrap justify-center gap-3">
          {['founder', 'doctor', 'lawyer', 'expert'].map((exp) => (
            <button
              key={exp}
              onClick={() => setSelectedExpert(exp)}
              className={`px-6 py-3 rounded-full text-xs font-heading font-bold uppercase tracking-wider transition-all ${
                selectedExpert === exp
                  ? 'bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/25 scale-105'
                  : 'glass-panel text-slate-300 border border-white/10 hover:border-cyan-400/40'
              }`}
            >
              {exp} Roadmap
            </button>
          ))}
        </div>

        {/* Animated Flow Road map */}
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {flows[selectedExpert].map((step, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-900/80 border border-white/5 flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-xs font-mono shrink-0">
                  {idx + 1}
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-semibold text-white block">{step}</span>
                  <span className="text-[10px] text-slate-400 font-mono block">Stage 0{idx + 1} Milestone</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
