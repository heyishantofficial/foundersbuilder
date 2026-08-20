import React, { useState } from 'react';
import { ArrowRight, Sparkles, Zap, TrendingUp, CheckCircle2, Video, Share2, Users, Eye, BarChart3, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero({ onOpenDiscovery, onOpenAssessment }) {
  const [activeMetric, setActiveMetric] = useState('reach');

  return (
    <section className="relative min-h-screen pt-32 pb-20 px-6 flex flex-col justify-center overflow-hidden bg-grid-pattern">
      {/* Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        {/* Left Copy Column */}
        <div className="lg:col-span-6 space-y-8 text-left">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-cyan-500/30 text-cyan-300 text-xs font-mono font-medium tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Organic Content Agency for Experts & Executives</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-heading font-extrabold tracking-tight text-white leading-[1.08]">
            YOU KNOW THINGS.<br />
            <span className="text-gradient-cyan">WE MAKE PEOPLE CARE.</span>
          </h1>

          {/* Supporting Copy */}
          <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed font-light">
            We turn expertise, stories, and opinions into organic content that builds recognisable personal brands. We manufacture authority from scratch.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <button
              onClick={onOpenDiscovery}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 text-slate-950 font-heading font-bold text-sm hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-cyan-500/25 flex items-center justify-center gap-3"
            >
              <span>Build My Brand</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenAssessment}
              className="px-6 py-4 rounded-xl glass-panel glass-panel-hover text-slate-200 font-heading font-semibold text-sm border border-white/10 flex items-center justify-center gap-2"
            >
              <Zap className="w-4 h-4 text-amber-400" />
              <span>60-Sec Brand Audit</span>
            </button>
          </div>

          {/* Proof Highlights */}
          <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4 text-left">
            <div>
              <span className="block font-heading font-bold text-xl sm:text-2xl text-white">25M+</span>
              <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Organic Views</span>
            </div>
            <div>
              <span className="block font-heading font-bold text-xl sm:text-2xl text-cyan-400">100%</span>
              <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">From Scratch</span>
            </div>
            <div>
              <span className="block font-heading font-bold text-xl sm:text-2xl text-white">4.9/5</span>
              <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Client Rating</span>
            </div>
          </div>
        </div>

        {/* Right Brand Engine Interactive Showcase */}
        <div className="lg:col-span-6">
          <div className="relative glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl shadow-cyan-950/40 overflow-hidden space-y-6">
            {/* Ambient Background Gradient Accent */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Header Header Status */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-mono font-medium text-slate-300 tracking-wide uppercase">
                  Personal Brand Authority Engine
                </span>
              </div>
              <span className="px-2.5 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[11px] font-mono">
                System Active
              </span>
            </div>

            {/* Dynamic Metric Switcher */}
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => setActiveMetric('reach')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  activeMetric === 'reach'
                    ? 'bg-cyan-500/15 border-cyan-400/50 text-white shadow-lg shadow-cyan-500/10'
                    : 'glass-panel border-white/5 text-slate-400 hover:text-white'
                }`}
              >
                <Eye className="w-4 h-4 text-cyan-400 mb-1" />
                <div className="text-xs font-mono text-slate-400">Monthly Reach</div>
                <div className="text-lg font-heading font-bold text-white">1.8M+</div>
              </button>

              <button
                onClick={() => setActiveMetric('engagement')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  activeMetric === 'engagement'
                    ? 'bg-cyan-500/15 border-cyan-400/50 text-white shadow-lg shadow-cyan-500/10'
                    : 'glass-panel border-white/5 text-slate-400 hover:text-white'
                }`}
              >
                <TrendingUp className="w-4 h-4 text-emerald-400 mb-1" />
                <div className="text-xs font-mono text-slate-400">Authority Index</div>
                <div className="text-lg font-heading font-bold text-emerald-400">98.4%</div>
              </button>

              <button
                onClick={() => setActiveMetric('leads')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  activeMetric === 'leads'
                    ? 'bg-cyan-500/15 border-cyan-400/50 text-white shadow-lg shadow-cyan-500/10'
                    : 'glass-panel border-white/5 text-slate-400 hover:text-white'
                }`}
              >
                <Users className="w-4 h-4 text-indigo-400 mb-1" />
                <div className="text-xs font-mono text-slate-400">Inbound Deals</div>
                <div className="text-lg font-heading font-bold text-indigo-300">14x YoY</div>
              </button>
            </div>

            {/* Content Pipeline Visualizer Card */}
            <div className="glass-panel p-5 rounded-2xl border border-white/10 space-y-4">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="flex items-center gap-2">
                  <Activity className="w-3.5 h-3.5 text-cyan-400" />
                  Content Pipeline Execution
                </span>
                <span className="text-cyan-400 font-semibold">100% Organic</span>
              </div>

              {/* Progress Steps */}
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs text-slate-300">
                    <span className="font-medium flex items-center gap-2">
                      <Video className="w-3.5 h-3.5 text-sky-400" />
                      1. Expert Extraction & Story Mining
                    </span>
                    <span className="text-emerald-400 font-mono text-[11px]">Completed</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-sky-500 to-cyan-400 rounded-full w-full" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs text-slate-300">
                    <span className="font-medium flex items-center gap-2">
                      <BarChart3 className="w-3.5 h-3.5 text-indigo-400" />
                      2. High-Status Edit & Format Polish
                    </span>
                    <span className="text-emerald-400 font-mono text-[11px]">Completed</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full w-full" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs text-slate-300">
                    <span className="font-medium flex items-center gap-2">
                      <Share2 className="w-3.5 h-3.5 text-cyan-400" />
                      3. Multi-Channel Authority Publishing
                    </span>
                    <span className="text-cyan-400 font-mono text-[11px]">In Progress</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-400 rounded-full w-4/5 animate-pulse" />
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Proof Badges */}
            <div className="grid grid-cols-2 gap-3 text-xs text-slate-300 pt-1">
              <div className="flex items-center gap-2 font-mono text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Zero Camera Setup Needed</span>
              </div>
              <div className="flex items-center gap-2 font-mono text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Done-For-You Execution</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

