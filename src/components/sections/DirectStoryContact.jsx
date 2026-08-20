import React, { useState } from 'react';
import { Send, CheckCircle2, ArrowUpRight, Lock, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function DirectStoryContact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    expertise: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {
      // fallback if confetti missing
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#0D0D0D] text-[#F6F6F4] border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Direct Storytelling Invitation */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/20 bg-zinc-900 font-mono-studio text-xs uppercase tracking-widest text-zinc-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>06 / DIRECT CONVERSATION</span>
            </div>

            <h2 className="font-syne text-4xl sm:text-6xl font-extrabold tracking-tighter leading-tight text-white">
              TELL US YOUR STORY.
            </h2>

            <p className="font-serif-editorial text-2xl text-zinc-300 leading-snug italic">
              "No sales calls. No aggressive pitches. Just a direct conversation about your expertise and how we bring it to light."
            </p>

            <div className="space-y-4 pt-4 font-mono-studio text-xs text-zinc-400">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center text-white text-[10px]">
                  ✓
                </div>
                <span>Direct response within 12 hours from our founders</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center text-white text-[10px]">
                  ✓
                </div>
                <span>Confidential story & positioning audit</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center text-white text-[10px]">
                  ✓
                </div>
                <span>No obligation, zero pressure</span>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Straightforward Form */}
          <div className="lg:col-span-7 bg-zinc-950 p-8 sm:p-12 rounded-3xl border border-white/15 shadow-2xl">
            {submitted ? (
              <div className="text-center py-12 space-y-6">
                <div className="w-16 h-16 bg-white text-black rounded-full flex items-center justify-center mx-auto text-2xl font-bold">
                  ✓
                </div>
                <h3 className="font-syne text-3xl font-bold text-white">STORY RECEIVED.</h3>
                <p className="font-serif-editorial text-xl text-zinc-300 max-w-md mx-auto">
                  Thank you, {formData.name || 'Founder'}. We will review your background and send you an authentic story strategy within 12 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-2.5 rounded-full border border-white/20 font-mono-studio text-xs uppercase tracking-widest text-white hover:bg-white hover:text-black transition-all"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-mono-studio text-xs uppercase tracking-wider text-zinc-400 mb-2">
                      YOUR FULL NAME *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Vance"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-zinc-900 border border-white/15 rounded-xl px-4 py-3.5 text-white placeholder-zinc-600 focus:outline-none focus:border-white transition-colors font-sans text-sm"
                    />
                  </div>

                  <div>
                    <label className="block font-mono-studio text-xs uppercase tracking-wider text-zinc-400 mb-2">
                      EMAIL OR LINKEDIN URL *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="alex@company.com or linkedin.com/in/alex"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-zinc-900 border border-white/15 rounded-xl px-4 py-3.5 text-white placeholder-zinc-600 focus:outline-none focus:border-white transition-colors font-sans text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono-studio text-xs uppercase tracking-wider text-zinc-400 mb-2">
                    WHAT IS YOUR CORE EXPERTISE / INDUSTRY? *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Fintech SaaS / Spine Surgery / B2B Logistics / AI Robotics"
                    value={formData.expertise}
                    onChange={(e) => setFormData({ ...formData, expertise: e.target.value })}
                    className="w-full bg-zinc-900 border border-white/15 rounded-xl px-4 py-3.5 text-white placeholder-zinc-600 focus:outline-none focus:border-white transition-colors font-sans text-sm"
                  />
                </div>

                <div>
                  <label className="block font-mono-studio text-xs uppercase tracking-wider text-zinc-400 mb-2">
                    TELL US YOUR STORY / WHAT YOU WANT TO BE KNOWN FOR
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Briefly describe what you do, how you did it, and what goal you want to achieve with your personal brand..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-zinc-900 border border-white/15 rounded-xl px-4 py-3.5 text-white placeholder-zinc-600 focus:outline-none focus:border-white transition-colors font-sans text-sm resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-white text-black py-4 rounded-xl font-mono-studio text-xs uppercase tracking-widest font-bold hover:bg-zinc-200 transition-colors flex items-center justify-center gap-3 shadow-lg"
                >
                  <span>SUBMIT YOUR STORY</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <p className="font-mono-studio text-[10px] text-center text-zinc-500 uppercase tracking-widest">
                  CONFIDENTIAL • NO SPAM EVER • FOUNDERS BUILDERS © 2026
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
