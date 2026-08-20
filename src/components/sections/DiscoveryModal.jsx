import React, { useState } from 'react';
import { X, Send, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function DiscoveryModal({ isOpen, onClose }) {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    profession: 'Founder',
    link: '',
    goal: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    confetti({ particleCount: 80, spread: 60 });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg glass-panel p-8 rounded-3xl border border-white/15 shadow-2xl space-y-6 text-left">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full glass-panel text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {!formSubmitted ? (
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block">
                STRATEGIC DISCOVERY SESSION
              </span>
              <h3 className="text-2xl font-heading font-bold text-white">
                Build My Personal Brand
              </h3>
              <p className="text-xs text-slate-300">
                Fill out a few quick details to schedule your 20-minute brand positioning consultation.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Dr. Alex Mercer"
                  className="w-full p-3 rounded-xl glass-panel border border-white/10 text-white text-xs focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="alex@company.com"
                  className="w-full p-3 rounded-xl glass-panel border border-white/10 text-white text-xs focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-1">
                  Professional Archetype
                </label>
                <select
                  value={formData.profession}
                  onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
                  className="w-full p-3 rounded-xl glass-panel border border-white/10 text-white text-xs focus:outline-none focus:border-cyan-400 bg-slate-900"
                >
                  <option value="Founder">Founder / CEO</option>
                  <option value="Doctor">Doctor / Physician</option>
                  <option value="Lawyer">Lawyer / Corporate Legal</option>
                  <option value="Expert">Consultant / Industry Expert</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-1">
                  Current LinkedIn / Website (Optional)
                </label>
                <input
                  type="text"
                  value={formData.link}
                  onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                  placeholder="linkedin.com/in/yourprofile"
                  className="w-full p-3 rounded-xl glass-panel border border-white/10 text-white text-xs focus:outline-none focus:border-cyan-400"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 font-heading font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
              >
                <span>Submit & Schedule Call</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center space-y-6 py-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-400/40 flex items-center justify-center mx-auto shadow-xl">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-heading font-bold text-white">
                Request Received!
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed max-w-sm mx-auto">
                Thank you, {formData.name}. Our agency lead will review your background and send over custom calendar invite options within 2 hours.
              </p>
            </div>

            <button
              onClick={() => {
                setFormSubmitted(false);
                onClose();
              }}
              className="px-6 py-3 rounded-xl bg-cyan-400 text-slate-950 font-heading font-bold text-xs uppercase tracking-wider"
            >
              Back to Website
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
