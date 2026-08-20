import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles, Mic, ShieldCheck, Camera } from 'lucide-react';

export default function EditorialHero({ onOpenContact, onOpenAudit }) {
  // Photos switcher from user's provided photos + studio generated photo
  const heroPhotos = [
    { src: '/images/hero_founder.jpg', label: 'Microphone Studio' },
    { src: '/photos/male_founder.jpeg', label: 'Male Founder' },
    { src: '/photos/female_founder.jpeg', label: 'Female Founder' },
    { src: '/photos/editorial_man.jpeg', label: 'Editorial Shot' }
  ];

  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-20 px-6 sm:px-12 bg-infinite-studio bg-studio-grid flex flex-col justify-between overflow-hidden">
      
      {/* Top Editorial Sub-header line */}
      <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row md:items-center justify-between border-b border-black/10 pb-6 mb-8 gap-4 font-mono-studio text-xs uppercase tracking-widest text-zinc-500">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 bg-black rounded-full inline-block"></span>
          <span className="font-semibold text-black">VOL. 01 / STORY-DRIVEN AGENCY</span>
        </div>
        <div className="flex items-center gap-6">
          <span>SPEC: FOUNDER & EXPERT BRANDING</span>
          <span>EST. 2026</span>
        </div>
      </div>

      {/* Main Hero Container */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto">
        
        {/* Left Column: Bold Direct Story Narrative */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col justify-center z-10"
        >
          {/* Circular Graphic Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-black/15 bg-white/70 backdrop-blur-sm mb-6 w-fit font-mono-studio text-xs text-black">
            <Mic className="w-3.5 h-3.5 text-black" />
            <span className="font-semibold tracking-wider uppercase">THE UNHEARD FOUNDER PROBLEM</span>
          </div>

          {/* Giant Editorial Headline */}
          <h1 className="font-syne font-extrabold text-4xl sm:text-6xl xl:text-7xl tracking-tighter leading-[0.95] text-black mb-8">
            THIS IS YOU <br />
            <span className="font-serif-editorial italic font-normal text-zinc-700">RIGHT NOW.</span>
          </h1>

          {/* Bold Core Statement directly from prompt */}
          <div className="border-l-2 border-black pl-6 py-2 mb-10 max-w-2xl">
            <p className="font-serif-editorial text-2xl sm:text-3xl text-zinc-900 leading-snug font-medium">
              "With all the knowledge, experience, and obviously so much money — but <span className="underline underline-offset-4 decoration-black/40">no one knows what you do</span>, how you do it, and what you did to become this successful."
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button 
              onClick={onOpenContact}
              className="group relative inline-flex items-center justify-center px-8 py-4 bg-black text-white font-mono-studio text-sm uppercase tracking-widest overflow-hidden rounded-full transition-all duration-300 hover:bg-zinc-800 shadow-xl"
            >
              <span className="relative z-10 flex items-center gap-3">
                <span>CHANGE THIS STORY</span>
                <span className="text-lg">→</span>
              </span>
            </button>

            <a 
              href="#horizontal-deck" 
              className="inline-flex items-center gap-3 px-6 py-4 rounded-full border border-black/15 font-mono-studio text-xs uppercase tracking-wider text-black hover:bg-white hover:border-black transition-all"
            >
              <span>Explore The Scroll</span>
              <ArrowDown className="w-4 h-4 text-black animate-bounce" />
            </a>
          </div>

          {/* Key Value Pill Indicators */}
          <div className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-black/10 font-mono-studio text-xs text-zinc-600">
            <div>
              <span className="block font-bold text-black text-lg">01</span>
              <span>Organic Distribution</span>
            </div>
            <div>
              <span className="block font-bold text-black text-lg">02</span>
              <span>Zero Pitching</span>
            </div>
            <div>
              <span className="block font-bold text-black text-lg">03</span>
              <span>Pure Authority</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Editorial Studio Photo with Switcher */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 relative flex flex-col items-center"
        >
          {/* Outer Border Box & Infinite Floor Shadow Frame */}
          <div className="relative w-full max-w-md aspect-[3/4] bg-white p-3 rounded-2xl border border-black/15 shadow-2xl overflow-hidden group">
            
            {/* Active Photo */}
            <img 
              src={heroPhotos[activePhotoIdx].src} 
              alt="Founder portrait editorial photo" 
              className="w-full h-full object-cover object-center rounded-xl filter grayscale contrast-105 group-hover:scale-105 transition-transform duration-700"
            />

            {/* Circular Rotating Badge Overlay */}
            <div className="absolute top-6 right-6 w-24 h-24 pointer-events-none">
              <svg className="w-full h-full animate-spin-slow" viewBox="0 0 100 100">
                <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
                <text className="font-mono-studio text-[9px] uppercase tracking-widest font-bold fill-black">
                  <textPath href="#circlePath" startOffset="0%">
                    FOUNDERS BUILDERS • AUTHENTIC BRANDING •
                  </textPath>
                </text>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="w-3 h-3 bg-black rounded-full"></span>
              </div>
            </div>

            {/* Bottom Overlay Label */}
            <div className="absolute bottom-6 left-6 right-6 bg-black/90 text-white p-4 rounded-xl backdrop-blur-md font-mono-studio text-xs flex items-center justify-between">
              <div>
                <p className="font-bold text-white uppercase tracking-wider">THE INVISIBLE SUCCESS</p>
                <p className="text-[10px] text-zinc-400">High Net Worth • Zero Digital Footprint</p>
              </div>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            </div>
          </div>

          {/* Photo Switcher Selector */}
          <div className="mt-4 flex items-center gap-2 bg-white/80 border border-black/10 p-1.5 rounded-full shadow-sm font-mono-studio text-[10px] uppercase">
            <span className="px-2 text-zinc-400 flex items-center gap-1">
              <Camera className="w-3 h-3 text-black" />
              <span>STORY PORTRAITS:</span>
            </span>
            {heroPhotos.map((ph, idx) => (
              <button
                key={idx}
                onClick={() => setActivePhotoIdx(idx)}
                className={`px-3 py-1 rounded-full transition-all ${
                  activePhotoIdx === idx 
                    ? 'bg-black text-white font-bold' 
                    : 'text-zinc-600 hover:text-black hover:bg-zinc-100'
                }`}
              >
                0{idx + 1}
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Prompt Bar */}
      <div className="max-w-7xl mx-auto w-full pt-8 flex items-center justify-between border-t border-black/10 font-mono-studio text-xs text-zinc-500 uppercase tracking-widest">
        <span>SCROLL HORIZONTALLY TO UNLOCK THE PHILOSOPHY</span>
        <span className="hidden sm:inline">PULL DOWN FOR STORY DECK →</span>
      </div>
    </section>
  );
}
