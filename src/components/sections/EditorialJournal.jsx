import React, { useState } from 'react';
import { ArrowRight, BookOpen, Clock, Tag, X } from 'lucide-react';

export default function EditorialJournal() {
  const [selectedEssay, setSelectedEssay] = useState(null);

  const essays = [
    {
      id: 'essay-1',
      tag: 'ORGANIC AUTHORITY',
      readTime: '4 min read',
      date: 'AUG 2026',
      cover: '/photos/home_x.jpeg',
      title: 'The Art of Silent Authority: Why Quiet Founders Win High-Ticket Deals',
      summary: 'When everyone is shouting on social media with aggressive sales pitches, the founder who simply explains their deep craft wins the room instantly.',
      content: `The single biggest mistake successful founders make when entering personal branding is trying to sound like a marketer.

You spent 10 to 15 years building an actual business. You have real battle scars, real P&L knowledge, and unique operational insights that 99% of social creators could only dream of having.

Yet, when founders hire traditional agencies, those agencies force them into generic template hooks like "10 Free AI Tools to Make $10k/month."

That destroys your authority.

Silent Authority is about turning your real work into organic stories. When you share how you solved a $2M supply chain crisis or why you fired your top performing toxic sales rep, you don't need to ask for a sale. Your ideal client reads it and thinks: "I need this person handling my problem."`
    },
    {
      id: 'essay-2',
      tag: 'CONTENT MACHINE',
      readTime: '6 min read',
      date: 'AUG 2026',
      cover: '/photos/office_sarcasm.jpeg',
      title: 'Why Pitching Kills High-Ticket Trust on LinkedIn and X',
      summary: 'High-net-worth clients don’t buy because of a discount or limited-time offer. They buy when they perceive you as the absolute master of your trade.',
      content: `If you sell a $50k consulting package, a $200k enterprise contract, or high-tier medical procedures, hard selling on social media backfires.

Direct sales pitches signal desperation. High-ticket buyers buy from authority figures, not pitchmen.

Instead of pitch posts:
1. Explain the mechanism behind your results.
2. Break down the mistakes your competitors make.
3. Share unfiltered case studies with exact numbers.

This flips the dynamic entirely: prospects reach out to you asking if you have room to take them on.`
    },
    {
      id: 'essay-3',
      tag: 'FOUNDER STORYTELLING',
      readTime: '5 min read',
      date: 'AUG 2026',
      cover: '/photos/death_to_stock.jpeg',
      title: 'How 2 Hours a Month Yields 30 Days of High-Impact Content',
      summary: 'You don’t need to spend 3 hours a day writing posts. Here is how our podcast-extraction framework mines half a year of authority from one afternoon.',
      content: `Most founders give up on content creation because they try to write posts from scratch while running a 50-person company.

That is unsustainable.

The solution is conversation-led mining:
- We record a 2-hour conversational dialogue.
- We pull out 4 long-form essays, 16 video reels, and 20 micro-insights.
- You review and approve in 10 minutes on a dashboard.
- The content distributes automatically.

Your personal brand stays active and dominant, while you remain focused on leading your business.`
    }
  ];

  return (
    <section id="essays" className="py-24 bg-white text-black border-t border-black/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-black/10 pb-8 gap-6">
          <div>
            <div className="flex items-center gap-2 font-mono-studio text-xs uppercase tracking-widest text-zinc-500 mb-3">
              <span className="w-2 h-2 rounded-full bg-black"></span>
              <span>05 / JOURNAL & ESSAYS</span>
            </div>
            <h2 className="font-syne text-4xl sm:text-6xl font-extrabold tracking-tighter uppercase text-black">
              DIRECT STORYTELLING
            </h2>
          </div>

          <p className="font-serif-editorial text-xl text-zinc-600 max-w-md italic">
            Zero sales fluff. Straightforward essays on organic reach, personal branding, and founder authority.
          </p>
        </div>

        {/* Essay Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {essays.map((essay) => (
            <article 
              key={essay.id}
              onClick={() => setSelectedEssay(essay)}
              className="group cursor-pointer bg-[#F6F6F4] rounded-3xl border border-black/10 flex flex-col justify-between overflow-hidden editorial-hover-card"
            >
              {/* Card Header Cover Image */}
              <div className="h-52 w-full overflow-hidden relative">
                <img 
                  src={essay.cover} 
                  alt={essay.title}
                  className="w-full h-full object-cover object-center filter grayscale group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-black text-white text-[10px] font-mono-studio px-2.5 py-1 rounded-full uppercase tracking-wider">
                  {essay.tag}
                </div>
              </div>

              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 font-mono-studio text-xs text-zinc-500 mb-4">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{essay.readTime}</span>
                  </div>

                  <h3 className="font-syne text-xl font-bold tracking-tight text-black mb-3 group-hover:text-zinc-700 transition-colors leading-snug">
                    {essay.title}
                  </h3>

                  <p className="font-sans text-xs text-zinc-600 leading-relaxed mb-6">
                    {essay.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-black/10 flex items-center justify-between font-mono-studio text-xs uppercase font-bold text-black group-hover:translate-x-1 transition-transform">
                  <span>Read Essay</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Reader Modal */}
      {selectedEssay && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-6 overflow-y-auto">
          <div className="bg-[#F6F6F4] text-black max-w-2xl w-full p-8 sm:p-12 rounded-3xl border border-black/20 shadow-2xl relative my-8">
            <button 
              onClick={() => setSelectedEssay(null)}
              className="absolute top-6 right-6 p-2 rounded-full border border-black/10 hover:bg-black hover:text-white transition-all z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="font-mono-studio text-xs uppercase tracking-widest text-zinc-500 border border-black/15 px-3 py-1 rounded-full">
              {selectedEssay.tag} • {selectedEssay.readTime}
            </span>

            <h3 className="font-syne text-3xl font-bold tracking-tight text-black my-6">
              {selectedEssay.title}
            </h3>

            <div className="prose font-sans text-zinc-800 text-sm sm:text-base leading-relaxed space-y-4 whitespace-pre-line border-t border-black/10 pt-6">
              {selectedEssay.content}
            </div>

            <div className="mt-8 pt-6 border-t border-black/10 flex items-center justify-between">
              <span className="font-mono-studio text-xs text-zinc-500 uppercase">
                FOUNDERS BUILDERS ESSAY ARCHIVE
              </span>

              <button 
                onClick={() => setSelectedEssay(null)}
                className="bg-black text-white px-6 py-2.5 rounded-full font-mono-studio text-xs uppercase tracking-wider"
              >
                Close Essay
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
