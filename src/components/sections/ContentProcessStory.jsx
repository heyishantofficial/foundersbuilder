import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mic, FileText, Video, Share2, Check, ArrowUpRight } from 'lucide-react';

export default function ContentProcessStory({ onOpenContact }) {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      num: '01',
      icon: Mic,
      title: 'Deep Story & Knowledge Extraction',
      tagline: 'NO SCRIPTS. NO PREPARED PITCHES.',
      desc: 'We sit down with you for a relaxed 2-hour podcast-style session every month. We ask the exact questions that unlock your 10+ years of domain experience, hard lessons, and counter-intuitive opinions.',
      deliverables: ['2 Hours Monthly Remote/Studio Session', 'Raw Knowledge Transcript Mining', 'Content Hook Architecture']
    },
    {
      num: '02',
      icon: FileText,
      title: 'Voice Sculpting & Essay Framing',
      tagline: 'YOUR AUTHENTIC VOICE, REFINED.',
      desc: 'We convert your raw thoughts into sharp, high-authority written content. Essays for LinkedIn, threads for X, and long-form articles that establish you as the undisputed thought leader in your niche.',
      deliverables: ['12x High-Authority Essays/Articles', '20+ Short Form Post Hooks', 'Personal Voice Blueprint']
    },
    {
      num: '03',
      icon: Video,
      title: 'High-Fashion Studio Production',
      tagline: 'MAGAZINE-QUALITY VISUALS & EDITING.',
      desc: 'Our editing lab transforms your video clips into high-contrast, editorial visual content with custom typography, motion graphics, color grading, and broadcast-grade audio.',
      deliverables: ['16x Short-Form Video Reels/Shorts', 'Custom Thumbnail & Visual Graphic Tokens', 'Broadcast Sound Clean Up']
    },
    {
      num: '04',
      icon: Share2,
      title: 'Organic Dominance & Community Reach',
      tagline: 'WINNING THE SOCIAL WORLD QUIETLY.',
      desc: 'We handle posting, optimization, analytics, and inbound opportunity tracking so your personal brand continuously builds trust, drives high-value inbound deals, and positions you at the top.',
      deliverables: ['Full Channel Management (LinkedIn/X/YouTube)', 'Inbound Deal Routing', 'Monthly Reach & Authority Analytics']
    }
  ];

  return (
    <section id="process" className="py-24 bg-[#F6F6F4] text-[#0D0D0D] border-t border-black/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-black/15 bg-white font-mono-studio text-xs uppercase tracking-widest text-black mb-4">
            <span className="w-2 h-2 rounded-full bg-black"></span>
            <span>04 / THE STEP-BY-STEP PROCESS</span>
          </div>

          <h2 className="font-syne text-4xl sm:text-6xl font-extrabold tracking-tighter leading-none text-black mb-6">
            THIS IS WHAT WE WILL DO WITH YOU.
          </h2>

          <p className="font-serif-editorial text-2xl text-zinc-700 leading-snug">
            No complex jargon. No fluff. A straightforward 4-stage pipeline that turns your hidden expertise into a dominant personal brand.
          </p>
        </div>

        {/* Interactive Step Navigator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Step Buttons */}
          <div className="lg:col-span-5 space-y-4">
            {steps.map((st, i) => {
              const IconComp = st.icon;
              const isActive = activeStep === i;
              return (
                <div
                  key={i}
                  onClick={() => setActiveStep(i)}
                  className={`cursor-pointer p-6 rounded-2xl border transition-all duration-300 ${
                    isActive 
                      ? 'bg-black text-white border-black shadow-xl scale-[1.02]' 
                      : 'bg-white text-black border-black/10 hover:border-black/30'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span className={`font-mono-studio text-sm font-bold ${isActive ? 'text-zinc-400' : 'text-zinc-500'}`}>
                        {st.num}
                      </span>
                      <h3 className="font-syne text-lg font-bold tracking-tight">
                        {st.title}
                      </h3>
                    </div>
                    <IconComp className={`w-5 h-5 ${isActive ? 'text-white' : 'text-zinc-400'}`} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Step Detailed Breakdown Display */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-12 rounded-3xl border border-black/15 shadow-xl min-h-[460px] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-black/10 pb-6 mb-8">
                <span className="font-mono-studio text-xs uppercase tracking-widest text-zinc-500">
                  STAGE {steps[activeStep].num} DETAILS
                </span>
                <span className="font-mono-studio text-xs uppercase tracking-widest text-black bg-zinc-100 px-3 py-1 rounded-full">
                  {steps[activeStep].tagline}
                </span>
              </div>

              <h3 className="font-syne text-3xl font-bold tracking-tight text-black mb-4">
                {steps[activeStep].title}
              </h3>

              <p className="font-sans text-base text-zinc-700 leading-relaxed mb-8">
                {steps[activeStep].desc}
              </p>

              <h4 className="font-mono-studio text-xs uppercase tracking-wider text-black font-bold mb-4">
                WHAT YOU GET IN THIS STAGE:
              </h4>

              <ul className="space-y-3 font-mono-studio text-xs text-zinc-800">
                {steps[activeStep].deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-black text-white flex items-center justify-center text-[10px]">
                      ✓
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom Callout */}
            <div className="mt-10 pt-6 border-t border-black/10 flex items-center justify-between">
              <span className="font-serif-editorial text-sm text-zinc-600 italic">
                Done for you. Time commitment: ~2 hours/month.
              </span>

              <button
                onClick={onOpenContact}
                className="group inline-flex items-center gap-2 bg-black text-white px-6 py-2.5 rounded-full font-mono-studio text-xs uppercase tracking-wider hover:bg-zinc-800 transition-all"
              >
                <span>Get Started</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
