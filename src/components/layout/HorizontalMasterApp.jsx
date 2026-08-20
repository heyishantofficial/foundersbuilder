import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, ArrowLeft, ArrowUpRight, Mic, Volume2, VolumeX, 
  Clock, X, Camera, Send, FileText, Video, Share2, ChevronRight, ChevronLeft
} from 'lucide-react';
import confetti from 'canvas-confetti';
import PersonalBrandScoreModal from '../sections/PersonalBrandScoreModal';
import DiscoveryModal from '../sections/DiscoveryModal';

export default function HorizontalMasterApp() {
  const [activePanel, setActivePanel] = useState(0);
  const [assessmentOpen, setAssessmentOpen] = useState(false);
  const [discoveryOpen, setDiscoveryOpen] = useState(false);
  const [selectedEssay, setSelectedEssay] = useState(null);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  const isWheelingRef = useRef(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    expertise: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  // User-provided photos ONLY (generated AI photo completely removed!)
  const userPhotos = [
    { src: '/photos/male_founder.jpeg', label: 'Male Founder' },
    { src: '/photos/female_founder.jpeg', label: 'Female Founder' },
    { src: '/photos/editorial_man.jpeg', label: 'Editorial Shot' },
    { src: '/photos/death_to_stock.jpeg', label: 'Office Studio' }
  ];

  // Mouse wheel listener to convert vertical wheeling to horizontal panel slides
  useEffect(() => {
    const handleWheel = (e) => {
      if (isWheelingRef.current) return;

      const delta = e.deltaY || e.deltaX;
      if (Math.abs(delta) < 15) return;

      if (delta > 0) {
        // Scroll down / right -> Next panel
        if (activePanel < 5) {
          isWheelingRef.current = true;
          setActivePanel((prev) => Math.min(5, prev + 1));
          setTimeout(() => { isWheelingRef.current = false; }, 700);
        }
      } else {
        // Scroll up / left -> Previous panel
        if (activePanel > 0) {
          isWheelingRef.current = true;
          setActivePanel((prev) => Math.max(0, prev - 1));
          setTimeout(() => { isWheelingRef.current = false; }, 700);
        }
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [activePanel]);

  // Keyboard Navigation Support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        setActivePanel((prev) => Math.min(5, prev + 1));
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        setActivePanel((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    try {
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    } catch (err) {}
  };

  const essays = [
    {
      id: 'essay-1',
      tag: 'ORGANIC AUTHORITY',
      readTime: '4 min read',
      cover: '/photos/home_x.jpeg',
      title: 'The Art of Silent Authority: Why Quiet Founders Win High-Ticket Deals',
      summary: 'When everyone is shouting on social media with aggressive sales pitches, the founder who simply explains their deep craft wins the room instantly.',
      content: `The single biggest mistake successful founders make when entering personal branding is trying to sound like a marketer.

You spent 10 to 15 years building an actual business. You have real battle scars, real P&L knowledge, and unique operational insights that 99% of social creators could only dream of having.

Silent Authority is about turning your real work into organic stories. When you share how you solved a $2M supply chain crisis or why you fired your top performing toxic sales rep, you don't need to ask for a sale. Your ideal client reads it and thinks: "I need this person handling my problem."`
    },
    {
      id: 'essay-2',
      tag: 'CONTENT MACHINE',
      readTime: '6 min read',
      cover: '/photos/office_sarcasm.jpeg',
      title: 'Why Pitching Kills High-Ticket Trust on LinkedIn and X',
      summary: 'High-net-worth clients don’t buy because of a discount or limited-time offer. They buy when they perceive you as the absolute master of your trade.',
      content: `If you sell a $50k consulting package, a $200k enterprise contract, or high-tier medical procedures, hard selling on social media backfires.

Direct sales pitches signal desperation. High-ticket buyers buy from authority figures, not pitchmen.

Instead of pitch posts:
1. Explain the mechanism behind your results.
2. Break down the mistakes your competitors make.
3. Share unfiltered case studies with exact numbers.`
    },
    {
      id: 'essay-3',
      tag: 'FOUNDER STORYTELLING',
      readTime: '5 min read',
      cover: '/photos/death_to_stock.jpeg',
      title: 'How 2 Hours a Month Yields 30 Days of High-Impact Content',
      summary: 'You don’t need to spend 3 hours a day writing posts. Here is how our podcast-extraction framework mines half a year of authority from one afternoon.',
      content: `Most founders give up on content creation because they try to write posts from scratch while running a 50-person company.

The solution is conversation-led mining:
- We record a 2-hour conversational dialogue.
- We pull out 4 long-form essays, 16 video reels, and 20 micro-insights.
- You review and approve in 10 minutes on a dashboard.
- The content distributes automatically.`
    }
  ];

  const processSteps = [
    {
      num: '01',
      icon: Mic,
      title: 'Deep Story & Knowledge Extraction',
      tagline: 'NO SCRIPTS. NO PREPARED PITCHES.',
      desc: 'We sit down with you for a relaxed 2-hour podcast-style session every month to unlock your 10+ years of domain experience, hard lessons, and counter-intuitive opinions.',
      deliverables: ['2 Hours Monthly Remote/Studio Session', 'Raw Knowledge Transcript Mining', 'Content Hook Architecture']
    },
    {
      num: '02',
      icon: FileText,
      title: 'Voice Sculpting & Essay Framing',
      tagline: 'YOUR AUTHENTIC VOICE, REFINED.',
      desc: 'We convert your raw thoughts into sharp, high-authority written content. Essays for LinkedIn, threads for X, and long-form articles that establish you as an undisputed authority.',
      deliverables: ['12x High-Authority Essays/Articles', '20+ Short Form Post Hooks', 'Personal Voice Blueprint']
    },
    {
      num: '03',
      icon: Video,
      title: 'High-Fashion Studio Production',
      tagline: 'MAGAZINE-QUALITY VISUALS & EDITING.',
      desc: 'Our editing lab transforms your video clips into high-contrast, editorial visual content with custom typography, motion graphics, color grading, and broadcast-grade audio.',
      deliverables: ['16x Short-Form Video Reels/Shorts', 'Custom Visual Graphic Tokens', 'Broadcast Sound Clean Up']
    },
    {
      num: '04',
      icon: Share2,
      title: 'Organic Dominance & Community Reach',
      tagline: 'WINNING THE SOCIAL WORLD QUIETLY.',
      desc: 'We handle posting, optimization, analytics, and inbound opportunity tracking so your personal brand continuously builds trust and brings high-value inbound deals.',
      deliverables: ['Full Channel Management (LinkedIn/X/YouTube)', 'Inbound Deal Routing', 'Monthly Reach & Authority Analytics']
    }
  ];

  const navItems = [
    { label: '01 / Identity', panel: 0 },
    { label: '02 / Philosophy', panel: 1 },
    { label: '03 / Proof', panel: 2 },
    { label: '04 / Process', panel: 3 },
    { label: '05 / Essays', panel: 4 },
    { label: '06 / Contact', panel: 5 }
  ];

  return (
    <div className="fixed inset-0 bg-[#F6F6F4] text-[#0D0D0D] font-sans selection:bg-black selection:text-white overflow-hidden">
      
      {/* Top Editorial Navigation Header */}
      <header className="absolute top-0 left-0 right-0 z-50 bg-[#F6F6F4]/90 backdrop-blur-md border-b border-black/10 py-4 px-6 sm:px-12 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 font-syne text-xl font-bold tracking-tighter text-black">
          <span>FOUNDERS BUILDERS</span>
          <span className="w-2 h-2 rounded-full bg-black"></span>
          <span className="font-mono-studio text-xs font-normal text-zinc-500 uppercase border border-zinc-300 px-1.5 py-0.5 rounded">© 2026</span>
        </a>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 font-mono-studio text-xs uppercase tracking-widest font-medium text-zinc-800">
          {navItems.map((item) => (
            <button 
              key={item.panel}
              onClick={() => setActivePanel(item.panel)}
              className={`transition-all ${
                activePanel === item.panel 
                  ? 'text-black font-bold underline underline-offset-4' 
                  : 'hover:text-black text-zinc-500'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setAudioPlaying(!audioPlaying)}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full border border-black/15 font-mono-studio text-xs uppercase tracking-wider text-black bg-white/50"
          >
            {audioPlaying ? <Volume2 className="w-3.5 h-3.5 animate-pulse text-emerald-600" /> : <VolumeX className="w-3.5 h-3.5 text-zinc-400" />}
            <span className="text-[10px]">{audioPlaying ? 'Audio ON' : 'Muted'}</span>
          </button>

          <button
            onClick={() => setActivePanel(5)}
            className="group flex items-center gap-2 bg-black text-white px-5 py-2 rounded-full font-mono-studio text-xs uppercase tracking-wider hover:bg-zinc-800 transition-all"
          >
            <span>Start Story</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Main Full-Screen Horizontal Slide Container */}
      <motion.div 
        animate={{ x: `-${activePanel * 100}vw` }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="flex w-[600vw] h-full"
      >
        
        {/* ========================================================================= */}
        {/* PANEL 01: HERO / IDENTITY */}
        {/* ========================================================================= */}
        <section className="w-[100vw] h-full flex-shrink-0 bg-infinite-studio bg-studio-grid pt-28 pb-16 px-6 sm:px-12 flex flex-col justify-between overflow-y-auto">
          
          <div className="max-w-7xl mx-auto w-full flex items-center justify-between border-b border-black/10 pb-4 font-mono-studio text-xs uppercase tracking-widest text-zinc-500">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 bg-black rounded-full"></span>
              <span className="font-semibold text-black">PANEL 01 / STORY HERO</span>
            </div>
            <span>SCROLL OR CLICK → TO PAN</span>
          </div>

          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto py-6">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-black/15 bg-white/70 font-mono-studio text-xs text-black">
                <Mic className="w-3.5 h-3.5" />
                <span className="font-semibold uppercase tracking-wider">THE UNHEARD FOUNDER PROBLEM</span>
              </div>

              <h1 className="font-syne font-extrabold text-4xl sm:text-6xl xl:text-7xl tracking-tighter leading-[0.95] text-black">
                THIS IS YOU <br />
                <span className="font-serif-editorial italic font-normal text-zinc-700">RIGHT NOW.</span>
              </h1>

              <div className="border-l-2 border-black pl-6 py-2 max-w-2xl">
                <p className="font-serif-editorial text-2xl sm:text-3xl text-zinc-900 leading-snug font-medium">
                  "With all the knowledge, experience, and obviously so much money — but <span className="underline underline-offset-4 decoration-black/40">no one knows what you do</span>, how you do it, and what you did to become this successful."
                </p>
              </div>

              <div className="flex items-center gap-4 pt-2">
                <button 
                  onClick={() => setActivePanel(5)}
                  className="px-8 py-4 bg-black text-white font-mono-studio text-sm uppercase tracking-widest rounded-full hover:bg-zinc-800 transition-all flex items-center gap-3 shadow-xl"
                >
                  <span>CHANGE THIS STORY</span>
                  <span>→</span>
                </button>

                <button 
                  onClick={() => setActivePanel(1)}
                  className="px-6 py-4 rounded-full border border-black/15 font-mono-studio text-xs uppercase tracking-wider text-black hover:bg-white transition-all flex items-center gap-2"
                >
                  <span>Philosophy Panel</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Column: User Provided Photo Switcher */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-sm aspect-[3/4] bg-white p-3 rounded-2xl border border-black/15 shadow-2xl overflow-hidden group">
                <img 
                  src={userPhotos[activePhotoIdx].src} 
                  alt="Founder portrait" 
                  className="w-full h-full object-cover object-center rounded-xl filter grayscale contrast-105 group-hover:scale-105 transition-transform duration-700"
                />

                <div className="absolute top-6 right-6 w-24 h-24 pointer-events-none">
                  <svg className="w-full h-full animate-spin-slow" viewBox="0 0 100 100">
                    <path id="cPath1" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
                    <text className="font-mono-studio text-[9px] uppercase tracking-widest font-bold fill-black">
                      <textPath href="#cPath1" startOffset="0%">FOUNDERS BUILDERS • AUTHENTIC BRANDING •</textPath>
                    </text>
                  </svg>
                </div>

                <div className="absolute bottom-6 left-6 right-6 bg-black/90 text-white p-4 rounded-xl backdrop-blur-md font-mono-studio text-xs flex items-center justify-between">
                  <div>
                    <p className="font-bold uppercase tracking-wider">THE INVISIBLE SUCCESS</p>
                    <p className="text-[10px] text-zinc-400">High Net Worth • Zero Digital Footprint</p>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                </div>
              </div>

              {/* Photo Switcher */}
              <div className="mt-4 flex items-center gap-2 bg-white/80 border border-black/10 p-1.5 rounded-full font-mono-studio text-[10px] uppercase">
                <span className="px-2 text-zinc-400 flex items-center gap-1">
                  <Camera className="w-3 h-3 text-black" />
                  <span>FOUNDER PHOTOS:</span>
                </span>
                {userPhotos.map((ph, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActivePhotoIdx(idx)}
                    className={`px-3 py-1 rounded-full transition-all ${
                      activePhotoIdx === idx ? 'bg-black text-white font-bold' : 'text-zinc-600 hover:text-black'
                    }`}
                  >
                    0{idx + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto w-full pt-4 border-t border-black/10 font-mono-studio text-xs text-zinc-500 uppercase flex items-center justify-between">
            <span>01 / 06 — IDENTITY</span>
            <button onClick={() => setActivePanel(1)} className="hover:text-black font-bold">NEXT: PHILOSOPHY →</button>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* PANEL 02: PHILOSOPHY ("THIS IS US") */}
        {/* ========================================================================= */}
        <section className="w-[100vw] h-full flex-shrink-0 bg-[#0D0D0D] text-[#F6F6F4] pt-28 pb-16 px-6 sm:px-12 flex flex-col justify-between overflow-y-auto">
          
          <div className="max-w-7xl mx-auto w-full flex items-center justify-between border-b border-white/10 pb-4 font-mono-studio text-xs uppercase tracking-widest text-zinc-400">
            <span>PANEL 02 / THE PHILOSOPHY</span>
            <span>ANTI-SALES MANIFESTO</span>
          </div>

          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto py-6">
            <div className="lg:col-span-7 space-y-6">
              <span className="font-mono-studio text-xs uppercase tracking-widest text-zinc-400 border border-white/20 px-3.5 py-1.5 rounded-full">
                OUR CORE BELIEF
              </span>

              <h2 className="font-syne text-4xl sm:text-6xl font-bold tracking-tight text-white">
                THIS IS US.
              </h2>

              <blockquote className="font-serif-editorial text-2xl sm:text-4xl text-white italic leading-snug border-l-2 border-white pl-6">
                "We believe that NOT being salesy is the best sales pitch you can ever present to someone so that they help you to make your sale bigger."
              </blockquote>

              <p className="text-zinc-400 font-sans text-base leading-relaxed max-w-xl">
                We help you turn your organic content into a personal and expert brand so you win the social world quietly, with maximum authority and zero desperate pitches.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 font-mono-studio text-xs text-zinc-300">
                <div>
                  <span className="block font-bold text-white text-xl">100%</span>
                  <span>Organic Trust</span>
                </div>
                <div>
                  <span className="block font-bold text-white text-xl">$0</span>
                  <span>Ad Spend Needed</span>
                </div>
                <div>
                  <span className="block font-bold text-white text-xl">High-Ticket</span>
                  <span>Inbound Reach</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm aspect-[4/5] rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
                <img 
                  src="/photos/female_founder.jpeg" 
                  alt="Female founder story photo" 
                  className="w-full h-full object-cover filter grayscale contrast-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 font-mono-studio text-xs text-white uppercase font-bold">
                  AUTHENTIC FOUNDER BRANDING
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto w-full pt-4 border-t border-white/10 font-mono-studio text-xs text-zinc-500 uppercase flex items-center justify-between">
            <span>02 / 06 — PHILOSOPHY</span>
            <button onClick={() => setActivePanel(2)} className="hover:text-white font-bold">NEXT: PROOF →</button>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* PANEL 03: PROOF & BEHIND THE SCENES */}
        {/* ========================================================================= */}
        <section className="w-[100vw] h-full flex-shrink-0 bg-[#0A0A0A] text-[#F6F6F4] pt-28 pb-16 px-6 sm:px-12 flex flex-col justify-between overflow-y-auto">
          
          <div className="max-w-7xl mx-auto w-full flex items-center justify-between border-b border-white/10 pb-4 font-mono-studio text-xs uppercase tracking-widest text-zinc-400">
            <span>PANEL 03 / WHY BRANDING MATTERS</span>
            <span>BEHIND THE SCENES PROOF</span>
          </div>

          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto py-6">
            <div className="lg:col-span-6 space-y-6">
              <h2 className="font-syne text-4xl sm:text-6xl font-bold tracking-tight text-white">
                WHY PERSONAL BRANDING IS A MUST.
              </h2>

              <p className="font-serif-editorial text-2xl text-zinc-300 italic leading-snug">
                "In a world flooded with paid ads and corporate noise, people don't buy from logos. They follow founders who share real knowledge."
              </p>

              <div className="space-y-3 font-mono-studio text-xs">
                <div className="bg-zinc-900/90 p-4 rounded-xl border border-white/10">
                  <p className="font-bold text-white uppercase">01 / TECH SAAS FOUNDER</p>
                  <p className="text-zinc-300 mt-1">Scaled to $14M ARR via organic LinkedIn & X essays without ever running a sales pitch.</p>
                </div>
                <div className="bg-zinc-900/90 p-4 rounded-xl border border-white/10">
                  <p className="font-bold text-white uppercase">02 / MEDICAL SURGEON & CLINIC OWNER</p>
                  <p className="text-zinc-300 mt-1">Created a 6-month patient waitlist simply by sharing educational procedure breakdowns.</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-white/20 shadow-xl">
                <img src="/photos/editorial_man.jpeg" alt="Editorial Founder" className="w-full h-full object-cover filter grayscale contrast-110" />
              </div>
              <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-white/20 shadow-xl mt-8">
                <img src="/photos/trinitrobenzene.jpeg" alt="Behind the scenes studio" className="w-full h-full object-cover filter grayscale contrast-110" />
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto w-full pt-4 border-t border-white/10 font-mono-studio text-xs text-zinc-500 uppercase flex items-center justify-between">
            <span>03 / 06 — PROOF</span>
            <button onClick={() => setActivePanel(3)} className="hover:text-white font-bold">NEXT: PROCESS →</button>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* PANEL 04: WHAT WE WILL DO WITH YOU (PROCESS) */}
        {/* ========================================================================= */}
        <section className="w-[100vw] h-full flex-shrink-0 bg-[#F6F6F4] text-[#0D0D0D] pt-28 pb-16 px-6 sm:px-12 flex flex-col justify-between overflow-y-auto">
          
          <div className="max-w-7xl mx-auto w-full flex items-center justify-between border-b border-black/10 pb-4 font-mono-studio text-xs uppercase tracking-widest text-zinc-500">
            <span>PANEL 04 / THE PROCESS</span>
            <span>STEP-BY-STEP EXECUTION</span>
          </div>

          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto py-6">
            <div className="lg:col-span-5 space-y-6">
              <h2 className="font-syne text-4xl sm:text-6xl font-extrabold tracking-tighter leading-none text-black">
                THIS IS WHAT WE WILL DO WITH YOU.
              </h2>

              <p className="font-serif-editorial text-2xl text-zinc-700 leading-snug">
                No complex jargon. A straightforward 4-stage pipeline that turns your hidden expertise into a dominant personal brand.
              </p>

              <div className="space-y-2">
                {processSteps.map((st, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveStep(i)}
                    className={`w-full text-left p-4 rounded-xl border font-mono-studio text-xs uppercase tracking-wider transition-all flex items-center justify-between ${
                      activeStep === i ? 'bg-black text-white border-black font-bold' : 'bg-white text-black border-black/10 hover:border-black/30'
                    }`}
                  >
                    <span>{st.num} / {st.title}</span>
                    <span>→</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-black/15 shadow-xl min-h-[380px] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-black/10 pb-4 mb-6 font-mono-studio text-xs uppercase">
                  <span className="text-zinc-500">STAGE {processSteps[activeStep].num}</span>
                  <span className="bg-zinc-100 px-3 py-1 rounded-full text-black font-bold">{processSteps[activeStep].tagline}</span>
                </div>

                <h3 className="font-syne text-2xl font-bold text-black mb-3">{processSteps[activeStep].title}</h3>
                <p className="text-zinc-700 font-sans text-sm leading-relaxed mb-6">{processSteps[activeStep].desc}</p>

                <ul className="space-y-2 font-mono-studio text-xs text-zinc-800">
                  {processSteps[activeStep].deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full bg-black text-white flex items-center justify-center text-[10px]">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="font-serif-editorial text-xs text-zinc-500 italic mt-6 border-t border-black/10 pt-4">
                Done for you. Time commitment: ~2 hours/month.
              </p>
            </div>
          </div>

          <div className="max-w-7xl mx-auto w-full pt-4 border-t border-black/10 font-mono-studio text-xs text-zinc-500 uppercase flex items-center justify-between">
            <span>04 / 06 — PROCESS</span>
            <button onClick={() => setActivePanel(4)} className="hover:text-black font-bold">NEXT: ESSAYS →</button>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* PANEL 05: EDITORIAL JOURNAL & ESSAYS */}
        {/* ========================================================================= */}
        <section className="w-[100vw] h-full flex-shrink-0 bg-white text-black pt-28 pb-16 px-6 sm:px-12 flex flex-col justify-between overflow-y-auto">
          
          <div className="max-w-7xl mx-auto w-full flex items-center justify-between border-b border-black/10 pb-4 font-mono-studio text-xs uppercase tracking-widest text-zinc-500">
            <span>PANEL 05 / ESSAYS & BLOG</span>
            <span>DIRECT STORYTELLING</span>
          </div>

          <div className="max-w-7xl mx-auto w-full my-auto py-6">
            <div className="mb-6">
              <h2 className="font-syne text-4xl sm:text-5xl font-extrabold tracking-tighter uppercase text-black">
                FOUNDER ESSAYS & INSIGHTS
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {essays.map((essay) => (
                <article 
                  key={essay.id}
                  onClick={() => setSelectedEssay(essay)}
                  className="group cursor-pointer bg-[#F6F6F4] rounded-2xl border border-black/10 overflow-hidden editorial-hover-card flex flex-col justify-between"
                >
                  <div className="h-44 w-full overflow-hidden relative">
                    <img src={essay.cover} alt={essay.title} className="w-full h-full object-cover filter grayscale group-hover:scale-105 transition-transform duration-500" />
                    <span className="absolute top-3 left-3 bg-black text-white text-[9px] font-mono-studio px-2 py-0.5 rounded-full uppercase">{essay.tag}</span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-syne text-lg font-bold text-black mb-2 leading-snug group-hover:text-zinc-700">{essay.title}</h3>
                      <p className="font-sans text-xs text-zinc-600 leading-relaxed mb-4">{essay.summary}</p>
                    </div>
                    <div className="pt-3 border-t border-black/10 flex items-center justify-between font-mono-studio text-xs font-bold">
                      <span>Read Essay</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="max-w-7xl mx-auto w-full pt-4 border-t border-black/10 font-mono-studio text-xs text-zinc-500 uppercase flex items-center justify-between">
            <span>05 / 06 — ESSAYS</span>
            <button onClick={() => setActivePanel(5)} className="hover:text-black font-bold">NEXT: CONTACT →</button>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* PANEL 06: DIRECT CONTACT FORM */}
        {/* ========================================================================= */}
        <section className="w-[100vw] h-full flex-shrink-0 bg-[#0D0D0D] text-[#F6F6F4] pt-28 pb-16 px-6 sm:px-12 flex flex-col justify-between overflow-y-auto">
          
          <div className="max-w-7xl mx-auto w-full flex items-center justify-between border-b border-white/10 pb-4 font-mono-studio text-xs uppercase tracking-widest text-zinc-400">
            <span>PANEL 06 / DIRECT CONVERSATION</span>
            <span>ZERO SALES FLUFF</span>
          </div>

          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto py-6">
            <div className="lg:col-span-5 space-y-6">
              <h2 className="font-syne text-4xl sm:text-6xl font-extrabold tracking-tighter text-white">
                TELL US YOUR STORY.
              </h2>

              <p className="font-serif-editorial text-2xl text-zinc-300 italic leading-snug">
                "No sales calls. No aggressive pitches. Just a direct conversation about your expertise and how we bring it to light."
              </p>

              <div className="space-y-2 font-mono-studio text-xs text-zinc-400">
                <p>✓ Direct response within 12 hours from our founders</p>
                <p>✓ Confidential story & positioning audit</p>
                <p>✓ No obligation, zero pressure</p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-zinc-950 p-8 sm:p-10 rounded-3xl border border-white/15 shadow-2xl">
              {submitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-14 h-14 bg-white text-black rounded-full flex items-center justify-center mx-auto text-xl font-bold">✓</div>
                  <h3 className="font-syne text-2xl font-bold text-white">STORY RECEIVED.</h3>
                  <p className="font-serif-editorial text-lg text-zinc-300">Thank you, {formData.name || 'Founder'}. We will review your background within 12 hours.</p>
                  <button onClick={() => setSubmitted(false)} className="px-6 py-2 rounded-full border border-white/20 font-mono-studio text-xs uppercase text-white">Send Another</button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4 font-mono-studio text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-zinc-400 uppercase mb-1">YOUR NAME *</label>
                      <input type="text" required placeholder="Alex Vance" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full bg-zinc-900 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-white font-sans text-sm" />
                    </div>
                    <div>
                      <label className="block text-zinc-400 uppercase mb-1">EMAIL / LINKEDIN *</label>
                      <input type="text" required placeholder="alex@company.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full bg-zinc-900 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-white font-sans text-sm" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-zinc-400 uppercase mb-1">YOUR CORE EXPERTISE *</label>
                    <input type="text" required placeholder="Fintech SaaS / Spine Surgery / AI Robotics" value={formData.expertise} onChange={(e) => setFormData({ ...formData, expertise: e.target.value })} className="w-full bg-zinc-900 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-white font-sans text-sm" />
                  </div>

                  <div>
                    <label className="block text-zinc-400 uppercase mb-1">TELL US YOUR STORY</label>
                    <textarea rows={3} placeholder="What knowledge or lessons do you want to be known for?" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="w-full bg-zinc-900 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-white font-sans text-sm resize-none"></textarea>
                  </div>

                  <button type="submit" className="w-full bg-white text-black py-3.5 rounded-xl font-bold uppercase tracking-widest hover:bg-zinc-200 transition-colors">
                    SUBMIT YOUR STORY →
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="max-w-7xl mx-auto w-full pt-4 border-t border-white/10 font-mono-studio text-xs text-zinc-500 uppercase flex items-center justify-between">
            <span>06 / 06 — DIRECT CONVERSATION</span>
            <span>FOUNDERS BUILDERS © 2026</span>
          </div>
        </section>

      </motion.div>

      {/* Floating Bottom Left & Right Horizontal Controls */}
      <div className="absolute bottom-6 right-6 z-40 flex items-center gap-3">
        <button
          onClick={() => setActivePanel((prev) => Math.max(0, prev - 1))}
          disabled={activePanel === 0}
          className={`p-3 rounded-full border shadow-lg backdrop-blur-md transition-all ${
            activePanel === 0 
              ? 'border-zinc-300 text-zinc-400 bg-white/40 cursor-not-allowed' 
              : 'border-black/20 text-black bg-white hover:bg-black hover:text-white'
          }`}
          title="Previous Horizontal Panel"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <span className="font-mono-studio text-xs font-bold text-black bg-white/90 border border-black/15 px-3 py-2 rounded-full shadow-sm">
          0{activePanel + 1} / 06
        </span>

        <button
          onClick={() => setActivePanel((prev) => Math.min(5, prev + 1))}
          disabled={activePanel === 5}
          className={`p-3 rounded-full border shadow-lg backdrop-blur-md transition-all ${
            activePanel === 5 
              ? 'border-zinc-300 text-zinc-400 bg-white/40 cursor-not-allowed' 
              : 'border-black/20 text-black bg-white hover:bg-black hover:text-white'
          }`}
          title="Next Horizontal Panel"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Reader Modal */}
      {selectedEssay && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-6 overflow-y-auto">
          <div className="bg-[#F6F6F4] text-black max-w-2xl w-full p-8 rounded-3xl border border-black/20 shadow-2xl relative my-8">
            <button onClick={() => setSelectedEssay(null)} className="absolute top-6 right-6 p-2 rounded-full border border-black/10 hover:bg-black hover:text-white transition-all">
              <X className="w-5 h-5" />
            </button>
            <span className="font-mono-studio text-xs uppercase text-zinc-500">{selectedEssay.tag} • {selectedEssay.readTime}</span>
            <h3 className="font-syne text-2xl font-bold text-black my-4">{selectedEssay.title}</h3>
            <div className="prose text-zinc-800 text-sm leading-relaxed whitespace-pre-line border-t border-black/10 pt-4">{selectedEssay.content}</div>
          </div>
        </div>
      )}

      {/* Modals */}
      <PersonalBrandScoreModal isOpen={assessmentOpen} onClose={() => setAssessmentOpen(false)} onOpenDiscovery={() => setDiscoveryOpen(true)} />
      <DiscoveryModal isOpen={discoveryOpen} onClose={() => setDiscoveryOpen(false)} />
    </div>
  );
}
