const pptxgen = require('pptxgenjs');
const path = require('path');
const fs = require('fs');

const pres = new pptxgen();
pres.layout = 'LAYOUT_16x9';
pres.author = 'Founder Builders';
pres.company = 'Founder Builders';
pres.title = 'Founder Builders Capabilities Deck 2026';

// Modern Acid Lime & Obsidian Editorial Palette (NO RED!)
const BG_CREAM = 'F6F4EE';
const BG_WHITE = 'FFFFFF';
const COLOR_DARK = '121212';
const COLOR_LIME = 'CCFF00'; // Electric Acid Lime
const COLOR_GRAY = '666666';
const COLOR_BORDER = 'D8D4C9';

const assetsDir = path.join(__dirname, 'assets');
const imgHero = path.join(assetsDir, 'indian_founder_hero.jpg');
const imgFounderShoot = path.join(assetsDir, 'Personal brand photography that captures personality_ Female founder shoot in London by By Shoug.jpeg');
const imgSocialFeed = path.join(assetsDir, '(1) Home _ X.jpeg');
const imgDoctor = path.join(assetsDir, 'indian_doctor.jpg');
const imgLawyer = path.join(assetsDir, 'indian_lawyer.jpg');
const imgAvatar = path.join(assetsDir, 'indian_ai_avatar.jpg');

function addHeader(slide, category, slideNum) {
  slide.addShape(pres.ShapeType.rect, {
    x: 0.8, y: 0.4, w: 2.6, h: 0.35,
    fill: { color: COLOR_LIME },
    line: { color: COLOR_DARK, width: 1 }
  });
  slide.addText(category, {
    x: 0.8, y: 0.4, w: 2.6, h: 0.35,
    fontFace: 'Arial', fontSize: 10, bold: true, color: COLOR_DARK, align: 'center', valign: 'middle'
  });

  if (slideNum) {
    slide.addText(slideNum, {
      x: 10.5, y: 0.4, w: 2.0, h: 0.35,
      fontFace: 'Arial', fontSize: 11, bold: true, color: COLOR_DARK, align: 'right'
    });
  }

  slide.addShape(pres.ShapeType.line, {
    x: 0.8, y: 0.9, w: 11.73, h: 0,
    line: { color: COLOR_BORDER, width: 1 }
  });
}

function addFooter(slide) {
  slide.addShape(pres.ShapeType.line, {
    x: 0.8, y: 7.0, w: 11.73, h: 0,
    line: { color: COLOR_BORDER, width: 1 }
  });
  slide.addText('FOUNDER BUILDERS  ·  PERSONAL BRANDS FOR FOUNDERS, DOCTORS, LAWYERS & EXPERTS', {
    x: 0.8, y: 7.05, w: 9.0, h: 0.3,
    fontFace: 'Arial', fontSize: 9, color: COLOR_GRAY, bold: true
  });
  slide.addText('2026', {
    x: 10.5, y: 7.05, w: 2.0, h: 0.3,
    fontFace: 'Arial', fontSize: 9, color: COLOR_GRAY, align: 'right', bold: true
  });
}

// ----------------------------------------------------
// SLIDE 1: TITLE / HERO SLIDE
// ----------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: BG_CREAM };

  slide.addText('FOUNDER BUILDERS', {
    x: 0.8, y: 0.8, w: 6.0, h: 0.4,
    fontFace: 'Arial', fontSize: 13, bold: true, color: COLOR_DARK, charSpacing: 2
  });

  slide.addText('CAPABILITIES DECK  —  2026', {
    x: 0.8, y: 1.2, w: 6.0, h: 0.3,
    fontFace: 'Arial', fontSize: 10, bold: true, color: COLOR_GRAY
  });

  slide.addText('Personal & Expert\nbrands, built organically.', {
    x: 0.8, y: 1.8, w: 5.5, h: 2.2,
    fontFace: 'Arial', fontSize: 36, bold: true, color: COLOR_DARK, lineSpacing: 42
  });

  slide.addText('We turn founders, doctors, lawyers, consultants, and expert professionals into the recognized authorities their industry wants to follow — through a systematic content engine and an AI persona that ships without you living on camera.', {
    x: 0.8, y: 4.2, w: 5.5, h: 1.5,
    fontFace: 'Arial', fontSize: 12, color: COLOR_DARK, lineSpacing: 18
  });

  slide.addShape(pres.ShapeType.roundRect, {
    x: 0.8, y: 5.9, w: 5.5, h: 0.5, rectRadius: 0.25,
    fill: { color: COLOR_LIME }, line: { color: COLOR_DARK, width: 1 }
  });
  slide.addText('Founders  ·  Doctors  ·  Lawyers  ·  Consultants  ·  Expert Professionals', {
    x: 0.8, y: 5.9, w: 5.5, h: 0.5,
    fontFace: 'Arial', fontSize: 10, bold: true, color: COLOR_DARK, align: 'center', valign: 'middle'
  });

  if (fs.existsSync(imgFounderShoot)) {
    slide.addImage({ path: imgFounderShoot, x: 6.8, y: 0.8, w: 5.73, h: 5.8 });
  }
}

// ----------------------------------------------------
// SLIDE 2: TABLE OF CONTENTS
// ----------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: BG_CREAM };
  addHeader(slide, 'FOUNDER BUILDERS', 'CONTENTS');
  addFooter(slide);

  slide.addText('CONTENTS', {
    x: 0.8, y: 1.2, w: 11.73, h: 0.8,
    fontFace: 'Arial', fontSize: 36, bold: true, color: COLOR_DARK
  });

  const topics = [
    { num: '01', title: 'The shift' },
    { num: '02', title: 'The opportunity' },
    { num: '03', title: 'Why a face beats a logo' },
    { num: '04', title: 'Proof it works across niches' },
    { num: '05', title: 'The content engine' },
    { num: '06', title: 'Your AI persona' },
    { num: '07', title: 'What we handle' },
    { num: '08', title: 'How we start' }
  ];

  topics.forEach((item, index) => {
    const col = index % 2;
    const row = Math.floor(index / 2);
    const x = 0.8 + col * 5.8;
    const y = 2.2 + row * 1.1;

    slide.addShape(pres.ShapeType.rect, {
      x: x, y: y, w: 5.3, h: 0.9,
      fill: { color: BG_WHITE }, line: { color: COLOR_BORDER, width: 1 }
    });

    slide.addShape(pres.ShapeType.rect, {
      x: x, y: y, w: 0.9, h: 0.9,
      fill: { color: COLOR_LIME }, line: { color: COLOR_BORDER, width: 1 }
    });

    slide.addText(item.num, {
      x: x, y: y, w: 0.9, h: 0.9,
      fontFace: 'Arial', fontSize: 18, bold: true, color: COLOR_DARK, align: 'center', valign: 'middle'
    });

    slide.addText(item.title, {
      x: x + 1.1, y: y, w: 4.0, h: 0.9,
      fontFace: 'Arial', fontSize: 16, bold: true, color: COLOR_DARK, valign: 'middle'
    });
  });
}

// ----------------------------------------------------
// SLIDE 3: 01 / THE SHIFT
// ----------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: BG_CREAM };
  addHeader(slide, 'FOUNDER BUILDERS', '01 / 08');
  addFooter(slide);

  slide.addText('THE SHIFT', {
    x: 0.8, y: 1.1, w: 6.0, h: 0.4,
    fontFace: 'Arial', fontSize: 12, bold: true, color: COLOR_DARK, charSpacing: 2
  });

  slide.addText("People don't follow\ncompanies. They\nfollow experts.", {
    x: 0.8, y: 1.6, w: 6.0, h: 2.2,
    fontFace: 'Arial', fontSize: 34, bold: true, color: COLOR_DARK, lineSpacing: 38
  });

  slide.addText('Audiences moved to feeds built around individuals. Most of the time spent on social today is one trusted professional talking to a camera, sharing real expertise. Clients, patients, and buyers decide who to trust long before they ever fill out a form — and the names winning that attention are experts with a clear point of view.', {
    x: 0.8, y: 4.0, w: 6.0, h: 1.5,
    fontFace: 'Arial', fontSize: 12, color: COLOR_DARK, lineSpacing: 18
  });

  slide.addShape(pres.ShapeType.rect, {
    x: 0.8, y: 5.6, w: 6.0, h: 1.1,
    fill: { color: COLOR_DARK }, line: { color: COLOR_DARK }
  });

  slide.addText('58%', {
    x: 1.0, y: 5.6, w: 1.8, h: 1.1,
    fontFace: 'Arial', fontSize: 36, bold: true, color: COLOR_LIME, valign: 'middle'
  });

  slide.addText('of all time on social media is now spent on short-form video — the format built for a single, human voice.\nSource: DataReportal, Digital 2026', {
    x: 2.8, y: 5.6, w: 3.8, h: 1.1,
    fontFace: 'Arial', fontSize: 10, color: 'FFFFFF', valign: 'middle'
  });

  if (fs.existsSync(imgSocialFeed)) {
    slide.addImage({ path: imgSocialFeed, x: 7.2, y: 1.1, w: 5.33, h: 5.6 });
  }
}

// ----------------------------------------------------
// SLIDE 4: 02 / THE OPPORTUNITY
// ----------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: BG_CREAM };
  addHeader(slide, 'FOUNDER BUILDERS', '02 / 08');
  addFooter(slide);

  slide.addText('THE OPPORTUNITY', {
    x: 0.8, y: 1.1, w: 11.73, h: 0.3,
    fontFace: 'Arial', fontSize: 12, bold: true, color: COLOR_DARK, charSpacing: 2
  });

  slide.addText('A $2-trillion shift most experts are sitting out.', {
    x: 0.8, y: 1.4, w: 11.73, h: 0.7,
    fontFace: 'Arial', fontSize: 30, bold: true, color: COLOR_DARK
  });

  slide.addText('The audience, the platforms and the buying power are already here. Founders, doctors, lawyers and consultants simply aren\'t in the room yet.', {
    x: 0.8, y: 2.1, w: 11.73, h: 0.4,
    fontFace: 'Arial', fontSize: 13, color: COLOR_GRAY
  });

  const stats = [
    { value: '$254B → $2T', label: 'Creator & expert economy, 2025 → 2035 (23.4% CAGR)\nSource: Precedence Research' },
    { value: '4 of 5', label: 'LinkedIn members drive business & hiring decisions — 2× buying power of average audience\nSource: LinkedIn / Sprout Social' },
    { value: '+36%', label: 'Year-over-year growth in professional video watch time\nSource: Sprout Social, 2026' },
    { value: '49%', label: 'of marketers say short-form video is their #1 ROI format for authority building\nSource: HubSpot, 2026' }
  ];

  stats.forEach((item, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.8 + col * 5.9;
    const y = 2.7 + row * 2.1;

    slide.addShape(pres.ShapeType.rect, {
      x: x, y: y, w: 5.5, h: 1.9,
      fill: { color: BG_WHITE }, line: { color: COLOR_BORDER, width: 1 }
    });

    slide.addText(item.value, {
      x: x + 0.4, y: y + 0.2, w: 4.7, h: 0.7,
      fontFace: 'Arial', fontSize: 32, bold: true, color: COLOR_DARK
    });

    slide.addText(item.label, {
      x: x + 0.4, y: y + 0.9, w: 4.7, h: 0.8,
      fontFace: 'Arial', fontSize: 12, color: COLOR_DARK, lineSpacing: 16
    });
  });
}

// ----------------------------------------------------
// SLIDE 5: 03 / TRUST
// ----------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: BG_CREAM };
  addHeader(slide, 'FOUNDER BUILDERS', '03 / 08');
  addFooter(slide);

  slide.addText('TRUST', {
    x: 0.8, y: 1.1, w: 6.0, h: 0.3,
    fontFace: 'Arial', fontSize: 12, bold: true, color: COLOR_DARK, charSpacing: 2
  });

  slide.addText('Trust compounds on a face, not a logo.', {
    x: 0.8, y: 1.4, w: 6.0, h: 1.0,
    fontFace: 'Arial', fontSize: 30, bold: true, color: COLOR_DARK
  });

  slide.addShape(pres.ShapeType.rect, {
    x: 0.8, y: 2.5, w: 6.0, h: 2.0,
    fill: { color: BG_WHITE }, line: { color: COLOR_BORDER, width: 1 }
  });

  slide.addText('Personal profile vs. company page (Founders, Doctors & Pros)', {
    x: 1.1, y: 2.7, w: 5.4, h: 0.3,
    fontFace: 'Arial', fontSize: 11, bold: true, color: COLOR_GRAY
  });

  slide.addText('2.75×', {
    x: 1.1, y: 3.0, w: 2.2, h: 0.7,
    fontFace: 'Arial', fontSize: 34, bold: true, color: COLOR_DARK
  });
  slide.addText('more impressions', {
    x: 3.3, y: 3.2, w: 3.2, h: 0.4,
    fontFace: 'Arial', fontSize: 12, bold: true, color: COLOR_DARK
  });

  slide.addText('5×', {
    x: 1.1, y: 3.7, w: 2.2, h: 0.7,
    fontFace: 'Arial', fontSize: 34, bold: true, color: COLOR_DARK
  });
  slide.addText('more engagement', {
    x: 3.3, y: 3.9, w: 3.2, h: 0.4,
    fontFace: 'Arial', fontSize: 12, bold: true, color: COLOR_DARK
  });

  slide.addShape(pres.ShapeType.rect, {
    x: 0.8, y: 4.7, w: 6.0, h: 2.0,
    fill: { color: COLOR_DARK }, line: { color: COLOR_DARK }
  });

  slide.addText('73% trust expert thought leadership over corporate marketing\n75% researched a service or practice they weren\'t considering\n60% willing to pay a premium for recognized expert authority\nSource: Edelman–LinkedIn Thought Leadership', {
    x: 1.1, y: 4.9, w: 5.4, h: 1.6,
    fontFace: 'Arial', fontSize: 11, color: 'FFFFFF', lineSpacing: 18
  });

  if (fs.existsSync(imgHero)) {
    slide.addImage({ path: imgHero, x: 7.2, y: 1.1, w: 5.33, h: 5.6 });
  }
}

// ----------------------------------------------------
// SLIDE 6: 04 / PROOF
// ----------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: BG_CREAM };
  addHeader(slide, 'FOUNDER BUILDERS', '04 / 08');
  addFooter(slide);

  slide.addText('PROOF ACROSS NICHES', {
    x: 0.8, y: 1.1, w: 11.73, h: 0.3,
    fontFace: 'Arial', fontSize: 12, bold: true, color: COLOR_DARK, charSpacing: 2
  });

  slide.addText('This already works — for founders, doctors & lawyers.', {
    x: 0.8, y: 1.4, w: 11.73, h: 0.6,
    fontFace: 'Arial', fontSize: 30, bold: true, color: COLOR_DARK
  });

  slide.addShape(pres.ShapeType.rect, {
    x: 0.8, y: 2.2, w: 5.6, h: 4.5,
    fill: { color: BG_WHITE }, line: { color: COLOR_BORDER, width: 1 }
  });

  if (fs.existsSync(imgDoctor)) {
    slide.addImage({ path: imgDoctor, x: 1.0, y: 2.4, w: 5.2, h: 2.4 });
  }

  slide.addText('DOCTOR  ·  Doctor Mike', {
    x: 1.0, y: 4.9, w: 5.2, h: 0.3,
    fontFace: 'Arial', fontSize: 12, bold: true, color: COLOR_DARK
  });

  slide.addText('A working family physician who started posting to correct bad health advice online. Today: 14.6M YouTube subscribers and 5B+ views. Same credentials you have — plus a system for showing up.', {
    x: 1.0, y: 5.2, w: 5.2, h: 1.3,
    fontFace: 'Arial', fontSize: 11, color: COLOR_DARK, lineSpacing: 16
  });

  slide.addShape(pres.ShapeType.rect, {
    x: 6.8, y: 2.2, w: 5.73, h: 4.5,
    fill: { color: BG_WHITE }, line: { color: COLOR_BORDER, width: 1 }
  });

  if (fs.existsSync(imgLawyer)) {
    slide.addImage({ path: imgLawyer, x: 7.0, y: 2.4, w: 5.33, h: 2.4 });
  }

  slide.addText('LAWYER  ·  LegalEagle', {
    x: 7.0, y: 4.9, w: 5.33, h: 0.3,
    fontFace: 'Arial', fontSize: 12, bold: true, color: COLOR_DARK
  });

  slide.addText('A practicing lawyer (Devin Stone) explaining the law in plain English. Drew ~4M followers and turned a law practice into a name people know. Not a celebrity. A professional who showed up consistently.', {
    x: 7.0, y: 5.2, w: 5.33, h: 1.3,
    fontFace: 'Arial', fontSize: 11, color: COLOR_DARK, lineSpacing: 16
  });
}

// ----------------------------------------------------
// SLIDE 7: OUR BELIEF
// ----------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: BG_CREAM };
  addHeader(slide, 'FOUNDER BUILDERS', 'OUR BELIEF');
  addFooter(slide);

  slide.addText('OUR BELIEF', {
    x: 0.8, y: 1.1, w: 11.73, h: 0.3,
    fontFace: 'Arial', fontSize: 12, bold: true, color: COLOR_DARK, charSpacing: 2
  });

  slide.addText('We build audiences you own — not attention you rent.', {
    x: 0.8, y: 1.4, w: 11.73, h: 0.8,
    fontFace: 'Arial', fontSize: 32, bold: true, color: COLOR_DARK
  });

  const beliefs = [
    { num: '01', title: 'Own the audience', desc: 'Ads stop the second you stop paying. A personal brand and its community keep working — an asset on your balance sheet, not a line on an invoice.' },
    { num: '02', title: 'Community over reach', desc: 'We optimise for trust and real relationships, not vanity metrics. A small, engaged audience of the right clients or investors beats a big, indifferent one.' },
    { num: '03', title: 'Compounds over time', desc: 'Every post adds to the last. Six months in, the back catalogue is still earning attention, inbound referrals and credibility while you sleep.' }
  ];

  beliefs.forEach((item, i) => {
    const x = 0.8 + i * 3.9;
    slide.addShape(pres.ShapeType.rect, {
      x: x, y: 2.5, w: 3.7, h: 4.2,
      fill: { color: BG_WHITE }, line: { color: COLOR_BORDER, width: 1 }
    });

    slide.addShape(pres.ShapeType.rect, {
      x: x + 0.3, y: 2.8, w: 0.8, h: 0.8,
      fill: { color: COLOR_LIME }, line: { color: COLOR_DARK, width: 1 }
    });

    slide.addText(item.num, {
      x: x + 0.3, y: 2.8, w: 0.8, h: 0.8,
      fontFace: 'Arial', fontSize: 18, bold: true, color: COLOR_DARK, align: 'center', valign: 'middle'
    });

    slide.addText(item.title, {
      x: x + 0.3, y: 3.8, w: 3.1, h: 0.5,
      fontFace: 'Arial', fontSize: 16, bold: true, color: COLOR_DARK
    });

    slide.addText(item.desc, {
      x: x + 0.3, y: 4.4, w: 3.1, h: 2.0,
      fontFace: 'Arial', fontSize: 11, color: COLOR_GRAY, lineSpacing: 16
    });
  });
}

// ----------------------------------------------------
// SLIDE 8: THE BLOCKER
// ----------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: BG_CREAM };
  addHeader(slide, 'FOUNDER BUILDERS', 'THE BLOCKER');
  addFooter(slide);

  slide.addText('THE BLOCKER  ·  WHY MOST EXPERTS NEVER START', {
    x: 0.8, y: 1.1, w: 11.73, h: 0.3,
    fontFace: 'Arial', fontSize: 12, bold: true, color: COLOR_DARK, charSpacing: 2
  });

  slide.addText("The problem isn't desire. It's bandwidth.", {
    x: 0.8, y: 1.5, w: 11.73, h: 0.8,
    fontFace: 'Arial', fontSize: 34, bold: true, color: COLOR_DARK
  });

  slide.addText('Every founder, doctor, lawyer and consultant already knows they should be visible online. But doing it properly takes 10–15 hours a week — ideas, scripts, filming, editing, posting, replying. You didn\'t build your career to become a full-time creator. So it starts, stalls, and quietly stops. That gap between knowing and doing is exactly what we remove.', {
    x: 0.8, y: 2.5, w: 6.5, h: 4.2,
    fontFace: 'Arial', fontSize: 14, color: COLOR_DARK, lineSpacing: 24
  });

  slide.addShape(pres.ShapeType.rect, {
    x: 7.8, y: 2.5, w: 4.73, h: 4.2,
    fill: { color: COLOR_DARK }, line: { color: COLOR_DARK }
  });

  slide.addText('10–15', {
    x: 8.1, y: 2.9, w: 4.13, h: 1.4,
    fontFace: 'Arial', fontSize: 64, bold: true, color: COLOR_LIME, align: 'center'
  });

  slide.addText('HOURS A WEEK', {
    x: 8.1, y: 4.3, w: 4.13, h: 0.4,
    fontFace: 'Arial', fontSize: 16, bold: true, color: 'FFFFFF', align: 'center', charSpacing: 2
  });

  slide.addText('to run content the way it actually works — the reason most personal brands never get off the ground.', {
    x: 8.1, y: 4.9, w: 4.13, h: 1.5,
    fontFace: 'Arial', fontSize: 12, color: 'FFFFFF', align: 'center', lineSpacing: 18
  });
}

// ----------------------------------------------------
// SLIDE 9: 05 / THE SYSTEM
// ----------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: BG_CREAM };
  addHeader(slide, 'FOUNDER BUILDERS', '05 / 08');
  addFooter(slide);

  slide.addText('THE SYSTEM', {
    x: 0.8, y: 1.1, w: 11.73, h: 0.3,
    fontFace: 'Arial', fontSize: 12, bold: true, color: COLOR_DARK, charSpacing: 2
  });

  slide.addText('One system. Every step of content, handled.', {
    x: 0.8, y: 1.4, w: 11.73, h: 0.6,
    fontFace: 'Arial', fontSize: 28, bold: true, color: COLOR_DARK
  });

  const steps = [
    '01 Strategy & positioning',
    '02 Research & ideation',
    '03 Scripting & hooks',
    '04 Capture (Session / AI)',
    '05 Editing (Long & Short)',
    '06 Design & graphics',
    '07 Distribution',
    '08 Community & DMs',
    '09 Analytics & iteration'
  ];

  steps.forEach((step, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 0.8 + col * 3.9;
    const y = 2.2 + row * 1.5;

    slide.addShape(pres.ShapeType.rect, {
      x: x, y: y, w: 3.7, h: 1.3,
      fill: { color: BG_WHITE }, line: { color: COLOR_BORDER, width: 1 }
    });

    slide.addText(step, {
      x: x + 0.2, y: y, w: 3.3, h: 1.3,
      fontFace: 'Arial', fontSize: 13, bold: true, color: COLOR_DARK, valign: 'middle'
    });
  });
}

// ----------------------------------------------------
// SLIDE 10: 06 / AI INFRASTRUCTURE
// ----------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: BG_CREAM };
  addHeader(slide, 'FOUNDER BUILDERS', '06 / 08');
  addFooter(slide);

  slide.addText('AI INFRASTRUCTURE', {
    x: 0.8, y: 1.1, w: 6.0, h: 0.3,
    fontFace: 'Arial', fontSize: 12, bold: true, color: COLOR_DARK, charSpacing: 2
  });

  slide.addText('Your persona.\nNot your presence.', {
    x: 0.8, y: 1.4, w: 6.0, h: 1.2,
    fontFace: 'Arial', fontSize: 32, bold: true, color: COLOR_DARK
  });

  slide.addText('We capture your voice, face and point of view once. From there your AI persona joins the production line — turning your ideas into finished videos without you back on camera every week. You stay the author; the system does the labour. You approve, it ships.', {
    x: 0.8, y: 2.7, w: 6.0, h: 1.5,
    fontFace: 'Arial', fontSize: 12, color: COLOR_DARK, lineSpacing: 18
  });

  slide.addShape(pres.ShapeType.rect, {
    x: 0.8, y: 4.4, w: 6.0, h: 2.3,
    fill: { color: COLOR_DARK }, line: { color: COLOR_DARK }
  });

  slide.addText('Already happening in the open:\n• Klarna\'s CEO delivered quarterly earnings through an AI avatar (2025)\n• Zoom\'s CEO now sends an AI avatar to select meetings\n• Reid Hoffman created "Reid AI" digital twin to interview himself', {
    x: 1.0, y: 4.6, w: 5.6, h: 1.9,
    fontFace: 'Arial', fontSize: 11, color: 'FFFFFF', lineSpacing: 18
  });

  if (fs.existsSync(imgAvatar)) {
    slide.addImage({ path: imgAvatar, x: 7.2, y: 1.1, w: 5.33, h: 5.6 });
  }
}

// ----------------------------------------------------
// SLIDE 11: THE WORKFLOW
// ----------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: BG_CREAM };
  addHeader(slide, 'FOUNDER BUILDERS', 'THE WORKFLOW');
  addFooter(slide);

  slide.addText('THE WORKFLOW  ·  HOW IT FITS TOGETHER', {
    x: 0.8, y: 1.1, w: 11.73, h: 0.3,
    fontFace: 'Arial', fontSize: 12, bold: true, color: COLOR_DARK, charSpacing: 2
  });

  slide.addText('30 minutes from you. A full content operation in return.', {
    x: 0.8, y: 1.4, w: 11.73, h: 0.7,
    fontFace: 'Arial', fontSize: 28, bold: true, color: COLOR_DARK
  });

  const wfSteps = [
    { num: '01', title: 'YOU', text: 'A 30-minute voice note or idea dump. That\'s the whole ask on your time.' },
    { num: '02', title: 'FB + AI PERSONA', text: 'We script, produce and edit — your persona on camera, our team on the system.' },
    { num: '03', title: 'DISTRIBUTION', text: 'Published across LinkedIn, Instagram, YouTube and more, on a set cadence.' },
    { num: '04', title: 'COMMUNITY', text: 'Engagement handled, conversations nurtured, warm leads routed back to you.' }
  ];

  wfSteps.forEach((s, i) => {
    const x = 0.8 + i * 2.95;
    slide.addShape(pres.ShapeType.rect, {
      x: x, y: 2.4, w: 2.7, h: 4.3,
      fill: { color: BG_WHITE }, line: { color: COLOR_BORDER, width: 1 }
    });

    slide.addShape(pres.ShapeType.rect, {
      x: x + 0.2, y: 2.6, w: 0.6, h: 0.6,
      fill: { color: COLOR_LIME }, line: { color: COLOR_DARK, width: 1 }
    });

    slide.addText(s.num, {
      x: x + 0.2, y: 2.6, w: 0.6, h: 0.6,
      fontFace: 'Arial', fontSize: 14, bold: true, color: COLOR_DARK, align: 'center', valign: 'middle'
    });

    slide.addText(s.title, {
      x: x + 0.2, y: 3.4, w: 2.3, h: 0.4,
      fontFace: 'Arial', fontSize: 13, bold: true, color: COLOR_DARK
    });

    slide.addText(s.text, {
      x: x + 0.2, y: 3.9, w: 2.3, h: 2.6,
      fontFace: 'Arial', fontSize: 11, color: COLOR_DARK, lineSpacing: 16
    });
  });
}

// ----------------------------------------------------
// SLIDE 12: 07 / WHAT WE HANDLE
// ----------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: BG_CREAM };
  addHeader(slide, 'FOUNDER BUILDERS', '07 / 08');
  addFooter(slide);

  slide.addText('WHAT WE HANDLE', {
    x: 0.8, y: 1.1, w: 11.73, h: 0.3,
    fontFace: 'Arial', fontSize: 12, bold: true, color: COLOR_DARK, charSpacing: 2
  });

  slide.addText('What you get, every month.', {
    x: 0.8, y: 1.4, w: 11.73, h: 0.6,
    fontFace: 'Arial', fontSize: 30, bold: true, color: COLOR_DARK
  });

  const deliverables = [
    'Content strategy (Positioning, monthly plan, angles)',
    '[ X ] short-form videos (Persona / avatar led, edited)',
    '[ X ] authority pieces (Long-form video / thought leadership)',
    'Branded graphics (Thumbnails, carousels, captions)',
    'Multi-platform distribution (Scheduling & publishing)',
    'Community management (Engagement, DMs & lead routing)',
    'Monthly analytics (Plain numbers, performance review)',
    'One accountable team (One process, one point of contact)'
  ];

  deliverables.forEach((item, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.8 + col * 5.9;
    const y = 2.2 + row * 1.1;

    slide.addShape(pres.ShapeType.rect, {
      x: x, y: y, w: 5.5, h: 0.9,
      fill: { color: BG_WHITE }, line: { color: COLOR_BORDER, width: 1 }
    });

    slide.addText(item, {
      x: x + 0.3, y: y, w: 5.0, h: 0.9,
      fontFace: 'Arial', fontSize: 12, bold: true, color: COLOR_DARK, valign: 'middle'
    });
  });
}

// ----------------------------------------------------
// SLIDE 13: WHO IT'S FOR
// ----------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: BG_CREAM };
  addHeader(slide, 'FOUNDER BUILDERS', "WHO IT'S FOR");
  addFooter(slide);

  slide.addText("WHO IT'S FOR", {
    x: 0.8, y: 1.1, w: 11.73, h: 0.3,
    fontFace: 'Arial', fontSize: 12, bold: true, color: COLOR_DARK, charSpacing: 2
  });

  slide.addText('For leaders & experts whose credibility is the product.', {
    x: 0.8, y: 1.4, w: 11.73, h: 0.6,
    fontFace: 'Arial', fontSize: 30, bold: true, color: COLOR_DARK
  });

  const targets = [
    { title: 'FOUNDERS & CEOS', text: 'Turn your expertise into inbound deals, hiring gravity, and investor trust. People back leaders they feel they already know.' },
    { title: 'DOCTORS & MEDICAL EXPERTS', text: 'Educate patients at scale, correct bad medical noise, and become the trusted authority in your specialty.' },
    { title: 'LAWYERS, PARTNERS & CONSULTANTS', text: 'Be the recognized industry authority, not the hidden option. High-ticket practices compound on personal credibility.' }
  ];

  targets.forEach((item, i) => {
    const x = 0.8 + i * 3.9;
    slide.addShape(pres.ShapeType.rect, {
      x: x, y: 2.2, w: 3.7, h: 4.5,
      fill: { color: BG_WHITE }, line: { color: COLOR_BORDER, width: 1 }
    });

    slide.addShape(pres.ShapeType.rect, {
      x: x + 0.3, y: 2.5, w: 3.1, h: 0.5,
      fill: { color: COLOR_DARK }, line: { color: COLOR_DARK }
    });

    slide.addText(item.title, {
      x: x + 0.3, y: 2.5, w: 3.1, h: 0.5,
      fontFace: 'Arial', fontSize: 11, bold: true, color: COLOR_LIME, align: 'center', valign: 'middle'
    });

    slide.addText(item.text, {
      x: x + 0.3, y: 3.2, w: 3.1, h: 3.2,
      fontFace: 'Arial', fontSize: 12, color: COLOR_DARK, lineSpacing: 18
    });
  });
}

// ----------------------------------------------------
// SLIDE 14: TIMING
// ----------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: BG_CREAM };
  addHeader(slide, 'FOUNDER BUILDERS', 'TIMING');
  addFooter(slide);

  slide.addText('TIMING  ·  THE COST OF WAITING', {
    x: 0.8, y: 1.1, w: 11.73, h: 0.3,
    fontFace: 'Arial', fontSize: 12, bold: true, color: COLOR_DARK, charSpacing: 2
  });

  slide.addText('Every quarter you wait, someone else compounds.', {
    x: 0.8, y: 1.4, w: 11.73, h: 0.7,
    fontFace: 'Arial', fontSize: 32, bold: true, color: COLOR_DARK
  });

  slide.addText('Attention and trust are winner-takes-most. The accounts that start now own the top of the feed for your niche — and every month of back catalogue makes them harder to catch. Meanwhile the hard part just got cheap: AI persona tools crossed into the mainstream in 2025. The window is open. It narrows as your peers step into it.', {
    x: 0.8, y: 2.3, w: 6.5, h: 4.4,
    fontFace: 'Arial', fontSize: 14, color: COLOR_DARK, lineSpacing: 24
  });

  slide.addShape(pres.ShapeType.rect, {
    x: 7.8, y: 2.3, w: 4.73, h: 4.4,
    fill: { color: COLOR_DARK }, line: { color: COLOR_DARK }
  });

  slide.addText('First-mover advantage', {
    x: 8.1, y: 2.7, w: 4.13, h: 0.5,
    fontFace: 'Arial', fontSize: 20, bold: true, color: COLOR_LIME
  });

  slide.addText('The audience you build this year is the moat you keep next year. Starting is the whole game.', {
    x: 8.1, y: 3.4, w: 4.13, h: 3.0,
    fontFace: 'Arial', fontSize: 14, color: 'FFFFFF', lineSpacing: 22
  });
}

// ----------------------------------------------------
// SLIDE 15: 08 / HOW WE START
// ----------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: BG_CREAM };
  addHeader(slide, 'FOUNDER BUILDERS', '08 / 08');
  addFooter(slide);

  slide.addText('HOW WE START', {
    x: 0.8, y: 1.1, w: 11.73, h: 0.3,
    fontFace: 'Arial', fontSize: 12, bold: true, color: COLOR_DARK, charSpacing: 2
  });

  slide.addText('Live in weeks, not months.', {
    x: 0.8, y: 1.4, w: 11.73, h: 0.6,
    fontFace: 'Arial', fontSize: 30, bold: true, color: COLOR_DARK
  });

  const timeline = [
    { period: 'WEEK 1–2', title: 'Deep-dive & capture', desc: 'Positioning, niche and angles locked. We record your voice, face and persona.' },
    { period: 'WEEK 3–4', title: 'Engine setup', desc: 'Channels prepared, first content batch produced, everything on-brand.' },
    { period: 'MONTH 2', title: 'Full cadence live', desc: 'Content shipping on schedule; the community engine starts running.' },
    { period: 'MONTH 3+', title: 'Optimise & compound', desc: 'We double down on what works and scale the back catalogue.' }
  ];

  timeline.forEach((item, i) => {
    const x = 0.8 + i * 2.95;
    slide.addShape(pres.ShapeType.rect, {
      x: x, y: 2.2, w: 2.7, h: 4.5,
      fill: { color: BG_WHITE }, line: { color: COLOR_BORDER, width: 1 }
    });

    slide.addShape(pres.ShapeType.rect, {
      x: x + 0.2, y: 2.5, w: 2.3, h: 0.4,
      fill: { color: COLOR_LIME }, line: { color: COLOR_DARK, width: 1 }
    });

    slide.addText(item.period, {
      x: x + 0.2, y: 2.5, w: 2.3, h: 0.4,
      fontFace: 'Arial', fontSize: 11, bold: true, color: COLOR_DARK, align: 'center', valign: 'middle'
    });

    slide.addText(item.title, {
      x: x + 0.2, y: 3.1, w: 2.3, h: 0.6,
      fontFace: 'Arial', fontSize: 14, bold: true, color: COLOR_DARK
    });

    slide.addText(item.desc, {
      x: x + 0.2, y: 3.8, w: 2.3, h: 2.6,
      fontFace: 'Arial', fontSize: 11, color: COLOR_DARK, lineSpacing: 16
    });
  });
}

// ----------------------------------------------------
// SLIDE 16: WHY US
// ----------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: BG_CREAM };
  addHeader(slide, 'FOUNDER BUILDERS', 'WHY US');
  addFooter(slide);

  slide.addText('WHY US  ·  WHY FOUNDER BUILDERS', {
    x: 0.8, y: 1.1, w: 11.73, h: 0.3,
    fontFace: 'Arial', fontSize: 12, bold: true, color: COLOR_DARK, charSpacing: 2
  });

  slide.addText('Why Founder Builders.', {
    x: 0.8, y: 1.4, w: 11.73, h: 0.6,
    fontFace: 'Arial', fontSize: 30, bold: true, color: COLOR_DARK
  });

  const reasons = [
    { num: '01', title: 'Organic-first', desc: 'We build owned audiences and real communities — not rented ad reach that dies when the budget does.' },
    { num: '02', title: 'AI-infrastructure native', desc: 'Your persona does the heavy lifting, so visibility doesn\'t cost you your calendar.' },
    { num: '03', title: 'Full-stack system', desc: 'Every step of content — strategy to community — run by one team, one process.' },
    { num: '04', title: 'Done-with-you', desc: 'You stay the author and the face. We run the operation behind you.' }
  ];

  reasons.forEach((r, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.8 + col * 5.9;
    const y = 2.2 + row * 2.2;

    slide.addShape(pres.ShapeType.rect, {
      x: x, y: y, w: 5.5, h: 2.0,
      fill: { color: BG_WHITE }, line: { color: COLOR_BORDER, width: 1 }
    });

    slide.addText(r.num, {
      x: x + 0.3, y: y + 0.2, w: 0.8, h: 0.4,
      fontFace: 'Arial', fontSize: 18, bold: true, color: COLOR_DARK
    });

    slide.addText(r.title, {
      x: x + 1.1, y: y + 0.2, w: 4.1, h: 0.4,
      fontFace: 'Arial', fontSize: 16, bold: true, color: COLOR_DARK
    });

    slide.addText(r.desc, {
      x: x + 0.3, y: y + 0.7, w: 4.9, h: 1.1,
      fontFace: 'Arial', fontSize: 12, color: COLOR_GRAY, lineSpacing: 16
    });
  });
}

// ----------------------------------------------------
// SLIDE 17: CALL TO ACTION
// ----------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: COLOR_DARK };

  slide.addText('FOUNDER BUILDERS', {
    x: 0.8, y: 1.0, w: 11.73, h: 0.4,
    fontFace: 'Arial', fontSize: 14, bold: true, color: COLOR_LIME, charSpacing: 2
  });

  slide.addText("Let's build the brand\npeople follow.", {
    x: 0.8, y: 1.6, w: 11.73, h: 2.0,
    fontFace: 'Arial', fontSize: 44, bold: true, color: 'FFFFFF', lineSpacing: 48
  });

  slide.addText("Book a working session — we'll map your persona, your positioning and your first 30 days of content, live.", {
    x: 0.8, y: 3.8, w: 8.0, h: 1.0,
    fontFace: 'Arial', fontSize: 16, color: 'FFFFFF', lineSpacing: 22
  });

  slide.addShape(pres.ShapeType.roundRect, {
    x: 0.8, y: 5.2, w: 3.5, h: 0.6, rectRadius: 0.3,
    fill: { color: COLOR_LIME }, line: { color: COLOR_LIME }
  });
  slide.addText('[ hello@founderbuilders.com ]', {
    x: 0.8, y: 5.2, w: 3.5, h: 0.6,
    fontFace: 'Arial', fontSize: 12, bold: true, color: COLOR_DARK, align: 'center', valign: 'middle'
  });

  slide.addShape(pres.ShapeType.roundRect, {
    x: 4.6, y: 5.2, w: 3.5, h: 0.6, rectRadius: 0.3,
    fill: { color: 'FFFFFF' }, line: { color: 'FFFFFF' }
  });
  slide.addText('[ founderbuilders.com/calendar ]', {
    x: 4.6, y: 5.2, w: 3.5, h: 0.6,
    fontFace: 'Arial', fontSize: 12, bold: true, color: COLOR_DARK, align: 'center', valign: 'middle'
  });

  slide.addText('Founder Builders  ·  Personal & Expert Brands, Built Organically', {
    x: 0.8, y: 6.5, w: 11.73, h: 0.4,
    fontFace: 'Arial', fontSize: 10, color: 'FFFFFF', bold: true
  });
}

// Write to file
const outputPath = path.join(__dirname, 'FounderBuildersDeck.pptx');
pres.writeFile({ fileName: outputPath }).then(file => {
  console.log('Successfully updated PPTX presentation for entire personal & expert branding audience at:', outputPath);
}).catch(err => {
  console.error('Error generating PPTX:', err);
});
