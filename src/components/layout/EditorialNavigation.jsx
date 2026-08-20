import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, ArrowUpRight, Menu, X } from 'lucide-react';

export default function EditorialNavigation({ onOpenContact, onOpenAudit }) {
  const [scrolled, setScrolled] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleAudio = () => {
    setAudioPlaying(!audioPlaying);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#F6F6F4]/90 backdrop-blur-md border-b border-black/10 py-3' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-mx-auto px-6 sm:px-12 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a href="#" className="group flex items-center gap-2 text-black font-syne text-xl font-bold tracking-tighter">
          <span>FOUNDERS BUILDERS</span>
          <span className="inline-block w-2 h-2 rounded-full bg-black group-hover:scale-150 transition-transform"></span>
          <span className="font-mono-studio text-xs font-normal text-zinc-500 uppercase tracking-widest border border-zinc-300 px-1.5 py-0.5 rounded">© 2026</span>
        </a>

        {/* Desktop Navigation Links (Magasinn / Looksgreat aesthetic) */}
        <nav className="hidden md:flex items-center gap-8 font-mono-studio text-xs uppercase tracking-widest font-medium text-zinc-800">
          <a href="#hero" className="hover:text-black hover:underline underline-offset-4 transition-all">
            01 / Identity
          </a>
          <a href="#horizontal-deck" className="hover:text-black hover:underline underline-offset-4 transition-all">
            02 / Philosophy
          </a>
          <a href="#process" className="hover:text-black hover:underline underline-offset-4 transition-all">
            03 / Process
          </a>
          <a href="#essays" className="hover:text-black hover:underline underline-offset-4 transition-all">
            04 / Essays
          </a>
          <a href="#contact" className="hover:text-black hover:underline underline-offset-4 transition-all">
            05 / Direct Talk
          </a>
        </nav>

        {/* Right Action & Audio Indicator */}
        <div className="hidden sm:flex items-center gap-4">
          <button 
            onClick={toggleAudio}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-black/15 hover:border-black font-mono-studio text-xs uppercase tracking-wider text-black transition-all bg-white/50"
            title="Toggle Studio Ambient Sound"
          >
            {audioPlaying ? (
              <>
                <Volume2 className="w-3.5 h-3.5 animate-pulse text-emerald-600" />
                <span className="text-[10px]">Studio Ambient ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 text-zinc-400" />
                <span className="text-[10px] text-zinc-500">Audio Muted</span>
              </>
            )}
          </button>

          <button
            onClick={onOpenContact}
            className="group flex items-center gap-2 bg-black text-white px-5 py-2 rounded-full font-mono-studio text-xs uppercase tracking-wider hover:bg-zinc-800 transition-all shadow-sm"
          >
            <span>Start Story</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-black p-2 focus:outline-none"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F6F6F4] border-b border-black/10 px-6 py-6 font-mono-studio text-sm uppercase tracking-widest flex flex-col gap-4">
          <a href="#hero" onClick={() => setMobileMenuOpen(false)}>01 / Identity</a>
          <a href="#horizontal-deck" onClick={() => setMobileMenuOpen(false)}>02 / Philosophy</a>
          <a href="#process" onClick={() => setMobileMenuOpen(false)}>03 / Process</a>
          <a href="#essays" onClick={() => setMobileMenuOpen(false)}>04 / Essays</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)}>05 / Direct Talk</a>
          <button
            onClick={() => { setMobileMenuOpen(false); onOpenContact(); }}
            className="w-full mt-2 bg-black text-white py-3 rounded-full text-center"
          >
            Start Story
          </button>
        </div>
      )}
    </header>
  );
}
