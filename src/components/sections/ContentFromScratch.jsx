import React, { useState } from 'react';
import { ArrowRight, Lightbulb, Compass, FileText, Video, Scissors, Share2, MessageSquare } from 'lucide-react';

export default function ContentFromScratch() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      title: '01. RAW THOUGHT',
      icon: Lightbulb,
      content: '"Most founders don\'t actually have a marketing problem."'
    },
    {
      title: '02. POSITIONING',
      icon: Compass,
      content: 'Founder POV: Unpacking positioning vs execution drag.'
    },
    {
      title: '03. CONCEPT',
      icon: FileText,
      content: 'Why founders confuse marketing problems with positioning problems.'
    },
    {
      title: '04. SCRIPT',
      icon: FileText,
      content: 'Hook: "If your sales calls feel like pulling teeth, stop buying ads..."'
    },
    {
      title: '05. PRODUCTION',
      icon: Video,
      content: '4K Studio shoot + lighting + vocal pacing direction.'
    },
    {
      title: '06. EDIT & PACKAGING',
      icon: Scissors,
      content: 'Pacing + sound design + dynamic captions + carousel design.'
    },
    {
      title: '07. PUBLISH',
      icon: Share2,
      content: 'Distributed across LinkedIn, Instagram Reel, YouTube Short.'
    },
    {
      title: '08. RESPONSE',
      icon: MessageSquare,
      content: '140k Views, 420 Shares, 28 Inbound Discovery Call Requests.'
    }
  ];

  return (
    <section className="py-24 px-6 relative border-t border-white/5 bg-slate-950/90">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-widest block">
            Manufacturing Pipeline
          </span>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-white">
            An idea is only the beginning.
          </h2>
          <p className="text-slate-300 text-sm sm:text-base font-light">
            Watch how a single raw thought is manufactured into an authoritative brand asset.
          </p>
        </div>

        {/* Step Slider Tracker */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-2">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            const isActive = activeStep === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`p-3 rounded-xl text-left transition-all border ${
                  isActive
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                    : 'glass-panel border-white/5 text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className="w-4 h-4 mb-2" />
                <span className="text-[10px] font-mono block font-semibold">{s.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Transformation Card */}
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 text-center space-y-6 max-w-3xl mx-auto">
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block">
            STAGE 0{activeStep + 1} OF 08
          </span>
          <h3 className="text-2xl font-heading font-bold text-white">
            {steps[activeStep].title}
          </h3>
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-white/10 text-lg font-mono text-cyan-300">
            {steps[activeStep].content}
          </div>
          <div className="flex justify-between items-center pt-4">
            <button
              disabled={activeStep === 0}
              onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
              className="text-xs font-mono text-slate-400 hover:text-white disabled:opacity-30"
            >
              ← Previous Step
            </button>
            <button
              disabled={activeStep === steps.length - 1}
              onClick={() => setActiveStep((prev) => Math.min(steps.length - 1, prev + 1))}
              className="text-xs font-mono text-cyan-400 hover:text-cyan-300 disabled:opacity-30 flex items-center gap-1"
            >
              <span>Next Step</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="text-center pt-6">
          <p className="text-2xl sm:text-3xl font-heading font-bold text-gradient-gold">
            "We don't wait for content. We manufacture it."
          </p>
        </div>
      </div>
    </section>
  );
}
