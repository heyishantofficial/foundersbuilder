import React, { useState } from 'react';
import { Sparkles, Search, ArrowRight, Lightbulb, CheckCircle, Zap } from 'lucide-react';
import { PRESET_PROFESSIONS, getIdeasForProfession } from '../../data/generatorData';

export default function ContentGenerator() {
  const [query, setQuery] = useState('Dermatologist');
  const [activeIdeas, setActiveIdeas] = useState(() => getIdeasForProfession('Dermatologist'));
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = (professionName) => {
    setIsGenerating(true);
    setTimeout(() => {
      setActiveIdeas(getIdeasForProfession(professionName));
      setIsGenerating(false);
    }, 400);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      handleGenerate(query);
    }
  };

  return (
    <section id="generator" className="py-24 px-6 relative border-t border-white/5 bg-slate-950">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-cyan-500/30 text-cyan-300 text-xs font-mono font-medium">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Interactive Strategy Engine</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-white">
            Give us a profession.
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-light">
            Test how our strategy engine turns any professional background into high-converting organic video hooks.
          </p>
        </div>

        {/* Input & Preset Buttons */}
        <div className="max-w-2xl mx-auto space-y-4">
          <form onSubmit={handleFormSubmit} className="flex items-center gap-2 p-2 rounded-2xl glass-panel border border-white/15 shadow-xl">
            <div className="flex-1 flex items-center gap-3 px-4">
              <Search className="w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. Dermatologist, M&A Lawyer, AI Founder..."
                className="w-full bg-transparent text-white placeholder-slate-500 text-sm font-medium focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={isGenerating}
              className="px-6 py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-heading font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-cyan-500/20 flex items-center gap-2 disabled:opacity-50"
            >
              {isGenerating ? (
                <span>Generating...</span>
              ) : (
                <>
                  <span>Generate Ideas</span>
                  <Zap className="w-3.5 h-3.5 fill-current" />
                </>
              )}
            </button>
          </form>

          {/* Quick Presets */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="text-slate-400 font-mono text-[11px]">Presets:</span>
            {PRESET_PROFESSIONS.map((preset) => (
              <button
                key={preset.id}
                onClick={() => {
                  setQuery(preset.title);
                  handleGenerate(preset.title);
                }}
                className="px-3 py-1 rounded-full glass-panel border border-white/10 hover:border-cyan-400/40 text-slate-300 hover:text-white transition-colors"
              >
                {preset.title}
              </button>
            ))}
          </div>
        </div>

        {/* Results Cards Display */}
        <div className="space-y-6 pt-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-4 max-w-5xl mx-auto">
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
              Generated Content Blueprint for: <strong className="text-white">{query}</strong>
            </span>
            <span className="text-xs font-mono text-slate-400">
              {activeIdeas.length} Strategic Concepts
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {activeIdeas.map((idea, idx) => (
              <div
                key={idx}
                className="glass-panel glass-panel-hover p-6 rounded-2xl border border-white/10 flex flex-col justify-between space-y-4 text-left group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-full border border-cyan-500/20">
                      CONCEPT 0{idx + 1}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      {idea.format}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-lg text-white group-hover:text-cyan-300 transition-colors">
                    {idea.title}
                  </h3>

                  <div className="p-3.5 rounded-xl bg-slate-900/80 border border-white/5 space-y-1">
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Script Hook:</span>
                    <p className="text-xs font-mono text-slate-200 leading-relaxed italic">
                      "{idea.hook}"
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                  <span>Angle: <strong className="text-slate-200">{idea.angle}</strong></span>
                  <span className="text-emerald-400 font-semibold">{idea.expectedOutcome}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
