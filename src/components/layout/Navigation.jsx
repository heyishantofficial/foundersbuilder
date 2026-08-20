import React, { useState, useEffect } from 'react';
import { Sparkles, Menu, X, ArrowRight } from 'lucide-react';

export default function Navigation({ onOpenAssessment, onOpenDiscovery }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Approach', href: '#approach' },
    { name: 'Who We Build', href: '#who-we-build' },
    { name: 'Content Machine', href: '#content-machine' },
    { name: 'Content Lab', href: '#content-lab' },
    { name: 'Generator', href: '#generator' },
    { name: 'Work', href: '#work' },
    { name: 'Packages', href: '#packages' }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-slate-950/80 backdrop-blur-xl border-b border-white/10 shadow-2xl'
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-heading font-bold text-xl tracking-tight text-white block">
              VibeBrand<span className="text-cyan-400">.</span>
            </span>
            <span className="text-[10px] font-mono text-slate-400 tracking-widest uppercase block -mt-1">
              Personal Brand Agency
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 glass-panel px-6 py-2.5 rounded-full border border-white/10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-medium text-slate-300 hover:text-cyan-400 transition-colors tracking-wide"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={onOpenAssessment}
            className="px-4 py-2 rounded-full text-xs font-medium text-slate-300 hover:text-white border border-white/10 hover:border-cyan-500/40 glass-panel transition-all"
          >
            Brand Audit
          </button>
          <button
            onClick={onOpenDiscovery}
            className="px-5 py-2.5 rounded-full text-xs font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 hover:brightness-110 transition-all flex items-center gap-2 shadow-lg shadow-cyan-500/25"
          >
            <span>Let's Talk</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg glass-panel text-slate-300 hover:text-white"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden glass-panel border-b border-white/10 px-6 py-6 space-y-4 animate-fade-in">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-slate-200 hover:text-cyan-400 py-1.5"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="pt-4 border-t border-white/10 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAssessment();
              }}
              className="w-full py-2.5 rounded-lg text-xs font-medium text-slate-200 glass-panel text-center"
            >
              Take 60-Sec Brand Audit
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDiscovery();
              }}
              className="w-full py-2.5 rounded-lg text-xs font-semibold text-slate-950 bg-cyan-400 text-center"
            >
              Let's Talk →
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
