import React from 'react';
import { ShieldCheck, Heart, Sparkles, TrendingUp, Compass } from 'lucide-react';

export default function Philosophy() {
  const principles = [
    {
      num: '01',
      title: 'Expertise First',
      icon: ShieldCheck,
      desc: 'Your real-world domain knowledge is the raw material. We don\'t invent fake personas; we amplify your authentic experience.'
    },
    {
      num: '02',
      title: 'Personality Matters',
      icon: Heart,
      desc: 'People connect with human beings, not sterile corporate pitch decks. Your unique voice is your ultimate competitive moat.'
    },
    {
      num: '03',
      title: 'Originality Beats Volume',
      icon: Sparkles,
      desc: 'More content isn\'t necessarily better content. One sharp, original insight beats 50 generic AI-generated posts.'
    },
    {
      num: '04',
      title: 'Consistency Compounds',
      icon: TrendingUp,
      desc: 'A personal brand is an enduring asset built over time. We engineer a frictionless system so you never burn out.'
    },
    {
      num: '05',
      title: 'Strategy Before Aesthetics',
      icon: Compass,
      desc: 'A beautiful 4K video with nothing valuable to say is still nothing to say. Positioning dictates design.'
    }
  ];

  return (
    <section className="py-24 px-6 relative border-t border-white/5 bg-slate-950/80">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-widest block">
            Agency Manifesto
          </span>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-white">
            We don't believe experts should become "influencers".
          </h2>
          <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
            You don't need to dance on TikTok, chase viral trends, or become someone you're not. You simply need to communicate what you already know in a way people actually want to consume.
          </p>
        </div>

        {/* 5 Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {principles.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.num}
                className="glass-panel glass-panel-hover p-6 rounded-2xl border border-white/10 flex flex-col justify-between space-y-4 text-left"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-cyan-400 font-bold">{p.num}</span>
                    <Icon className="w-5 h-5 text-slate-400" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-white">{p.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
