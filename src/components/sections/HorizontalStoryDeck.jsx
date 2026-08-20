import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowLeft, CheckCircle2, Mic2, Sparkles, TrendingUp, Users, Award, Shield } from 'lucide-react';

export default function HorizontalStoryDeck({ onOpenContact }) {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      id: 'this-is-us',
      tag: '02 / THE PHILOSOPHY',
      title: 'THIS IS US.',
      subtitle: 'THE ANTI-SALES MANIFESTO',
      quote: "We believe that NOT being salesy is the best sales pitch you can ever present to someone so that they help you to make your sale bigger.",
      body: "We help you turn your organic content into a personal and expert brand so you win the social world quietly, with maximum authority and zero desperate pitches.",
      photo: '/photos/female_founder.jpeg',
      stats: [
        { label: 'Organic Trust', value: '100%' },
        { label: 'Ad Spend Required', value: '$0' },
        { label: 'Inbound Inquiries', value: 'High Ticket' }
      ]
    },
    {
      id: 'why-branding',
      tag: '03 / WHY BRANDING MATTERS',
      title: 'BEHIND THE SCENES.',
      subtitle: 'WHY PERSONAL BRANDING IS A MUST FOR YOU',
      quote: "In a world flooded with paid ads and corporate noise, people don't buy from logos. They follow founders who share real knowledge.",
      body: "When you build an expert brand around your authentic story, prospects don't feel like they're being sold to — they feel privileged to work with you.",
      photo: '/photos/editorial_man.jpeg',
      cases: [
        {
          role: 'Tech SaaS Founder',
          result: 'Scaled to $14M ARR via X & LinkedIn essays',
          insight: 'Never posted a single sales demo'
        },
        {
          role: 'Medical Surgeon / Clinic Owner',
          result: '6-Month Patient Waitlist',
          insight: 'Educational video breakdowns of complex procedures'
        },
        {
          role: 'Venture Capital Partner',
          result: '#1 Dealflow Access in Fintech',
          insight: 'Raw breakdown of startup failures & founder lessons'
        }
      ]
    }
  ];

  return (
    <section id="horizontal-deck" className="relative py-24 bg-[#0D0D0D] text-[#F6F6F4] overflow-hidden">
      
      {/* Editorial Header Bar */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 mb-12 flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-8 gap-6">
        <div>
          <div className="flex items-center gap-2 font-mono-studio text-xs uppercase tracking-widest text-zinc-400 mb-3">
            <span className="w-2 h-2 rounded-full bg-white"></span>
            <span>STORY SEQUENCE DECK</span>
          </div>
          <h2 className="font-syne text-3xl sm:text-5xl font-extrabold tracking-tighter uppercase">
            THE PHILOSOPHY & PROOF
          </h2>
        </div>

        {/* Navigation Control Arrows */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setActiveSlide(Math.max(0, activeSlide - 1))}
            disabled={activeSlide === 0}
            className={`p-4 rounded-full border ${activeSlide === 0 ? 'border-zinc-800 text-zinc-700 cursor-not-allowed' : 'border-white/30 text-white hover:bg-white hover:text-black'} transition-all`}
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          
          <span className="font-mono-studio text-sm text-zinc-400">
            0{activeSlide + 1} / 0{slides.length}
          </span>

          <button 
            onClick={() => setActiveSlide(Math.min(slides.length - 1, activeSlide + 1))}
            disabled={activeSlide === slides.length - 1}
            className={`p-4 rounded-full border ${activeSlide === slides.length - 1 ? 'border-zinc-800 text-zinc-700 cursor-not-allowed' : 'border-white/30 text-white hover:bg-white hover:text-black'} transition-all`}
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Slide Carousel Container */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="relative overflow-hidden min-h-[560px] rounded-3xl border border-white/10 bg-zinc-950 p-8 sm:p-14">
          
          {slides.map((slide, idx) => (
            <motion.div
              key={slide.id}
              initial={false}
              animate={{
                opacity: activeSlide === idx ? 1 : 0,
                x: activeSlide === idx ? '0%' : idx > activeSlide ? '100%' : '-100%',
                pointerEvents: activeSlide === idx ? 'auto' : 'none'
              }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 p-8 sm:p-14 flex flex-col justify-between"
            >
              {/* Top Tag & Title */}
              <div>
                <span className="font-mono-studio text-xs uppercase tracking-widest text-zinc-400 border border-white/15 px-3 py-1 rounded-full">
                  {slide.tag}
                </span>

                <h3 className="font-syne text-4xl sm:text-6xl font-bold tracking-tight mt-6 mb-2">
                  {slide.title}
                </h3>
                <p className="font-mono-studio text-xs text-zinc-500 uppercase tracking-widest">
                  {slide.subtitle}
                </p>
              </div>

              {/* Main Content Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-6 items-center">
                
                {/* Quote / Main Statement */}
                <div className="lg:col-span-7">
                  <blockquote className="font-serif-editorial text-2xl sm:text-4xl text-white italic leading-snug mb-6 border-l-2 border-white pl-6">
                    "{slide.quote}"
                  </blockquote>
                  <p className="text-zinc-400 font-sans text-sm sm:text-base leading-relaxed max-w-xl">
                    {slide.body}
                  </p>
                </div>

                {/* Right Photo & Cases Breakdown */}
                <div className="lg:col-span-5 flex flex-col items-center">
                  <div className="relative w-full max-w-xs aspect-[4/5] rounded-2xl overflow-hidden border border-white/20 mb-4 shadow-xl">
                    <img 
                      src={slide.photo} 
                      alt="Founder story photo" 
                      className="w-full h-full object-cover object-center filter grayscale contrast-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4 text-xs font-mono-studio text-white font-bold uppercase">
                      AUTHENTIC STORYTELLING
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="flex items-center justify-between pt-6 border-t border-white/10">
                <span className="font-mono-studio text-xs text-zinc-500 uppercase tracking-wider">
                  FOUNDERS BUILDERS © NARRATIVE FRAMEWORK
                </span>

                <button 
                  onClick={onOpenContact}
                  className="inline-flex items-center gap-2 text-xs font-mono-studio uppercase tracking-widest text-white hover:underline underline-offset-4"
                >
                  <span>Build Your Personal Brand</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
