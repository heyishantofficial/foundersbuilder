export const PRESET_PROFESSIONS = [
  {
    id: 'dermatologist',
    title: 'Dermatologist',
    category: 'Medical & Healthcare',
    ideas: [
      {
        title: 'Skincare Myth Busting',
        hook: 'Why your $200 serum isn\'t working (and what 10 years of clinical dermatology taught me).',
        format: 'Short-Form Reel / Short',
        angle: 'Educate & Simplify',
        expectedOutcome: 'High Save & Share Rate'
      },
      {
        title: 'Weekly Routine Breakdown',
        hook: '3 skincare mistakes I see patients make every single week.',
        format: 'Carousel & Video',
        angle: 'Actionable Advice',
        expectedOutcome: 'Trust & Consultation Inbounds'
      },
      {
        title: 'The Truth About Sunscreen',
        hook: 'What actually happens to your skin cells when you skip sunscreen for 5 years.',
        format: 'Deep-dive Breakdown',
        angle: 'Scientific Insight',
        expectedOutcome: 'Authority Building'
      },
      {
        title: 'Industry Secrets',
        hook: 'The skincare advice anti-aging brands don\'t want you to know.',
        format: 'Contrarian POV',
        angle: 'Unfiltered Expertise',
        expectedOutcome: 'Viral Engagement'
      },
      {
        title: 'Patient Q&A Spotlight',
        hook: 'Is retinol safe for everyone? Here\'s my honest medical breakdown.',
        format: 'Q&A Video',
        angle: 'Direct Audience Connection',
        expectedOutcome: 'Community Trust'
      }
    ]
  },
  {
    id: 'founder',
    title: 'Startup Founder',
    category: 'Business & Tech',
    ideas: [
      {
        title: 'Positioning vs Marketing',
        hook: 'Most founders don\'t have a marketing problem. They have a positioning problem.',
        format: 'LinkedIn Thought Leadership & Reel',
        angle: 'Contrarian Insight',
        expectedOutcome: 'Inbound Investor & Talent Interest'
      },
      {
        title: 'Early Mistakes Breakdown',
        hook: 'The $500k mistake I made before building my first executive team.',
        format: 'Storytelling Reel',
        angle: 'Vulnerability & Mastery',
        expectedOutcome: 'Relatability & Reputation'
      },
      {
        title: 'Hiring Playbook',
        hook: 'Why most startups hire too early (and the 3 metrics we check first).',
        format: 'Detailed Post & Short',
        angle: 'Framework & Playbook',
        expectedOutcome: 'High Share & Bookmark Rate'
      },
      {
        title: 'Near-Death Experience',
        hook: 'The single decision that almost killed our company growth in 2024.',
        format: 'Cinematic Monologue',
        angle: 'Raw Experience',
        expectedOutcome: 'Long-term Brand Loyalty'
      },
      {
        title: 'If I Started Again',
        hook: 'What I\'d do differently if I had to build a $10M company from scratch today.',
        format: 'Video & Article',
        angle: 'Actionable Vision',
        expectedOutcome: 'Foundational Authority'
      }
    ]
  },
  {
    id: 'lawyer',
    title: 'Corporate Lawyer',
    category: 'Legal & Finance',
    ideas: [
      {
        title: 'Contract Clause Breakdown',
        hook: 'The silent clause in your client agreement that could cost you millions.',
        format: 'Breakdown Short',
        angle: 'Risk Prevention',
        expectedOutcome: 'High Value Perception'
      },
      {
        title: 'Legal Myth Busting',
        hook: '3 legal myths startup founders still believe about NDA validity.',
        format: 'Carousel & Reel',
        angle: 'Demystifying Law',
        expectedOutcome: 'Thought Leadership'
      },
      {
        title: 'Real-world Case Commentary',
        hook: 'Why this high-profile lawsuit changed founder equity agreements forever.',
        format: 'Case Breakdown',
        angle: 'Current Events Analysis',
        expectedOutcome: 'Peer Recognition'
      },
      {
        title: 'Negotiation Playbook',
        hook: 'How to negotiate your valuation terms without scaring off lead investors.',
        format: 'Framework Video',
        angle: 'Strategic Mastery',
        expectedOutcome: 'High Retainer Inbounds'
      },
      {
        title: 'Legal Q&A',
        hook: 'When should a founder actually hire a lawyer? (Hint: Earlier than you think).',
        format: 'Conversational Short',
        angle: 'Direct Value',
        expectedOutcome: 'Qualified Discovery Calls'
      }
    ]
  },
  {
    id: 'consultant',
    title: 'Management Consultant',
    category: 'Strategy & Ops',
    ideas: [
      {
        title: 'Inefficiency Audit',
        hook: 'The silent revenue leak hiding inside 90% of mid-market executive teams.',
        format: 'Framework Reel',
        angle: 'Problem Diagnosis',
        expectedOutcome: 'Corporate Retainer Inbounds'
      },
      {
        title: 'Framework Teardown',
        hook: 'Why classic SWOT analysis is dead—and what we use instead for high-growth firms.',
        format: 'LinkedIn Post & Video',
        angle: 'Modern Methodology',
        expectedOutcome: 'Industry Authority'
      },
      {
        title: 'Client Transformation',
        hook: 'How we helped an enterprise client reduce operational drag by 40% in 90 days.',
        format: 'Case Study Breakdown',
        angle: 'Proof of Result',
        expectedOutcome: 'High Intent Leads'
      }
    ]
  }
];

export function getIdeasForProfession(query) {
  if (!query) return PRESET_PROFESSIONS[1].ideas;
  
  const cleanQuery = query.toLowerCase().trim();
  const found = PRESET_PROFESSIONS.find(p => p.title.toLowerCase().includes(cleanQuery) || p.id.includes(cleanQuery));
  
  if (found) return found.ideas;
  
  // Custom fallback generator for any entered profession
  return [
    {
      title: `The Truth About ${query.charAt(0).toUpperCase() + query.slice(1)}`,
      hook: `What 99% of people misunderstand about ${cleanQuery} (and why it matters today).`,
      format: 'Short-Form Reel',
      angle: 'Myth Busting',
      expectedOutcome: 'Viral Reach'
    },
    {
      title: 'Top 3 Lessons Learned',
      hook: `3 harsh truths I wish I knew when I started out as a ${cleanQuery}.`,
      format: 'Carousel / Story',
      angle: 'Personal Mastery',
      expectedOutcome: 'Deep Connection'
    },
    {
      title: 'Industry Secret Breakdown',
      hook: `The single biggest lever for performance in ${cleanQuery} that nobody talks about.`,
      format: 'Thought Leadership Breakdown',
      angle: 'Contrarian POV',
      expectedOutcome: 'High Authority'
    },
    {
      title: 'Framework Playbook',
      hook: `My exact 4-step framework for solving complex problems as a ${cleanQuery}.`,
      format: 'Educational Breakdown',
      angle: 'Actionable Guide',
      expectedOutcome: 'Bookmarks & Inbounds'
    }
  ];
}
