'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown, ArrowRight, ArrowUpRight, AudioLines, Bell, CalendarDays, Check,
  CheckCheck, ChevronDown, CircleHelp, Clock3, Contact, Copy, Fingerprint,
  Globe2, Linkedin, LockKeyhole, Menu, MessageCircle, Mic, Moon, MoreHorizontal,
  Network, QrCode, ScanLine, Search, Send, ShieldCheck, Sparkles, Sun, Users,
  Wallet, WifiOff, X, Zap,
} from 'lucide-react';

type Feature = { id: string; eyebrow: string; title: string; copy: string; icon: typeof Contact; screen: string };

const features: Feature[] = [
  { id: 'card', eyebrow: 'YOUR IDENTITY', title: 'A card that feels like you.', copy: 'Your photo, company logo, cover and every way to reach you — together on one beautiful, always-current card.', icon: Contact, screen: 'Digital card' },
  { id: 'share', eyebrow: 'ONE TAP AWAY', title: 'Make the introduction effortless.', copy: 'Share by QR, link, WhatsApp, NFC, wallet or home-screen widget. The other person does not need the app.', icon: QrCode, screen: 'Share your card' },
  { id: 'scan', eyebrow: 'CAPTURE THE MOMENT', title: 'Paper in. Contact remembered.', copy: 'Scan a paper business card or Doot QR, review the details, then save the person with the context of where you met.', icon: ScanLine, screen: 'Smart scanner' },
  { id: 'notes', eyebrow: 'REMEMBER THE DETAILS', title: 'Talk. Doot takes the notes.', copy: 'With everyone’s permission, turn a conversation into a summary, transcript and the promises each side made.', icon: AudioLines, screen: 'AI Notetaker' },
  { id: 'follow', eyebrow: 'CLOSE THE LOOP', title: 'The right nudge, at the right time.', copy: 'Plan follow-ups, see who has gone quiet, and reach out with a thoughtful message when it matters.', icon: Bell, screen: 'Follow-up list' },
  { id: 'ai', eyebrow: 'YOUR RELATIONSHIP MEMORY', title: 'Ask your network anything.', copy: 'Find the person behind a detail, recall a meeting or ask what you promised. Doot searches your own saved context.', icon: Sparkles, screen: 'Ask Doot AI' },
];

const integrationNames = ['HubSpot', 'Pipedrive', 'Zoho', 'GoHighLevel', 'Zapier', 'CSV export', 'ChatGPT', 'Claude'];
const explorerFeatures = [
  { name: 'Contacts', group: 'CAPTURE', detail: 'A living contact profile with where you met, notes, voice notes, tags and the next step.' },
  { name: 'Export & CRM', group: 'CAPTURE', detail: 'Choose contacts and send them to HubSpot, Pipedrive, Zoho, GoHighLevel, Zapier or CSV.' },
  { name: 'Commitments', group: 'REMEMBER', detail: 'See what you owe and what they owe, with due dates, reminders and proof.' },
  { name: 'Meetings', group: 'FOLLOW THROUGH', detail: 'Create Google Meet invitations or plan in-person meetings with a place and reminder.' },
  { name: 'Messages', group: 'FOLLOW THROUGH', detail: 'Draft welcome, follow-up and thank-you messages in a friendly, formal or short tone.' },
  { name: 'Celebrations', group: 'FOLLOW THROUGH', detail: 'Keep birthdays and anniversaries in view, with a wish ready in the mood you choose.' },
  { name: 'My meetings', group: 'ASK AI', detail: 'Ask about today, tomorrow or one person and see the meeting in your timezone.' },
  { name: 'Schedule a meeting', group: 'ASK AI', detail: 'Choose online or in-person, date, time and length from a short conversational form.' },
  { name: 'Reminders', group: 'ASK AI', detail: 'Say what you need to remember, review the proposed reminder and approve it.' },
  { name: 'Promises', group: 'ASK AI', detail: 'Ask what is owed, write a new promise down or mark a completed promise as kept.' },
  { name: 'Write messages', group: 'ASK AI', detail: 'Rewrite a personal message, change its tone or language, then send it yourself.' },
  { name: 'Birthday wishes', group: 'ASK AI', detail: 'Find who is celebrating and create a sweet, friendly, formal, short or funny wish.' },
  { name: 'Reconnect & recall', group: 'ASK AI', detail: 'Recall past meetings and surface people you have not spoken to in a while.' },
];
const journey = [
  { time: '09:00', title: 'A warm start', desc: 'A birthday reminder brings Maria to mind.', icon: Sparkles, tag: 'CELEBRATE' },
  { time: '11:00', title: 'Meet & capture', desc: 'Share your QR and scan five paper cards.', icon: QrCode, tag: 'CONNECT' },
  { time: '13:00', title: 'Lunch, remembered', desc: 'A conversation becomes notes and promises.', icon: Mic, tag: 'REMEMBER' },
  { time: '16:00', title: 'Demo, on time', desc: 'Your meeting and context are one tap away.', icon: CalendarDays, tag: 'FOLLOW THROUGH' },
  { time: '19:00', title: 'Close the loop', desc: 'Ask AI drafts the follow-ups. You press send.', icon: Send, tag: 'RECONNECT' },
];

function Device({ mode, theme }: { mode: string; theme: string }) {
  const landscape = mode === 'ai';
  return (
    <motion.div layout className={`device-wrap ${landscape ? 'device-landscape' : ''}`}>
      <div className="device-aura" />
      <motion.div layout className={`device ${landscape ? 'landscape' : ''}`}>
        <div className="device-island"><span /></div>
        <div className="device-top"><span>9:41</span><span>●●●  ▰</span></div>
        <div className="device-screen">
          <AnimatePresence mode="wait">
            <motion.div key={mode} className="device-content" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .35 }}>
              {mode === 'card' && <>
                <div className="screen-greeting"><span>Good morning, Anna</span><MoreHorizontal size={16}/></div>
                <div className="mini-profile"><div className="avatar avatar-large">AM</div><div><b>Anna Mathew</b><small>Founder · Brightleaf Studio</small></div><span className="verified">✓</span></div>
                <div className="mini-card"><div className="mini-card-glow"/><span className="mini-brand">BRIGHTLEAF <i>✳</i></span><div className="mini-card-name">Make good<br/>things happen.</div><div className="mini-card-bottom"><span>anna@brightleaf.studio</span><span>↗</span></div></div>
                <div className="screen-actions"><span><QrCode/> Share card</span><span><Contact/> My contacts</span></div>
                <div className="screen-note"><span className="note-icon"><Bell size={13}/></span><div><b>Robert saved your card</b><small>Just now · New connection</small></div><span className="note-dot"/></div>
              </>}
              {mode === 'share' && <>
                <div className="screen-heading">Share your card <small>Let’s make a connection.</small></div>
                <div className="qr-panel"><div className="qr-code"><QrCode size={105} strokeWidth={1.3}/><span>DOOT</span></div><small>Scan to save Anna’s card</small><div className="online-pill"><i/> Available offline</div></div>
                <div className="share-grid">{[['WhatsApp','◉'],['Copy link','↗'],['NFC tag','⌁'],['Wallet','▣']].map(([a,b])=><div key={a}><b>{b}</b><small>{a}</small></div>)}</div>
                <div className="screen-footnote"><ShieldCheck size={13}/> No app needed to receive your card</div>
              </>}
              {mode === 'scan' && <>
                <div className="screen-heading">Add a connection <small>Point, scan, and you’re done.</small></div>
                <div className="scan-view"><div className="scan-corner tl"/><div className="scan-corner tr"/><div className="scan-corner bl"/><div className="scan-corner br"/><div className="scan-card"><b>ROBERT D’SOUZA</b><small>Partnerships · Harbor Foods</small><small>robert@harborfoods.co</small><small>+91 98765 43210</small></div><motion.div className="scan-beam" animate={{ y: [0, 110, 0] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}/></div>
                <div className="saved-toast"><CheckCircleIcon/> Contact details found <span>98%</span></div>
                <div className="screen-button">Review contact <ArrowRight size={13}/></div>
              </>}
              {mode === 'notes' && <>
                <div className="screen-heading">Conversation notes <small>Client catch-up · Today, 1:00 PM</small></div>
                <div className="waveform">{Array.from({length:35},(_,i)=><motion.i key={i} animate={{height:[8,12+(i*7)%25,8]}} transition={{duration:.8+(i%5)*.12,repeat:Infinity,delay:i*.025}}/>)}</div>
                <div className="transcript"><span>TRANSCRIPT</span><p><b>Anna</b> Let’s get the proposal across by Friday.</p><p><b>Robert</b> Perfect. I’ll share the product list tomorrow.</p></div>
                <div className="summary-box"><b><Sparkles size={13}/> AI summary</b><p>Great conversation. Both sides have clear next steps.</p><div className="promise-row"><Check size={12}/> Send proposal · Friday</div><div className="promise-row"><Clock3 size={12}/> Product list · Tomorrow</div></div>
              </>}
              {mode === 'follow' && <>
                <div className="screen-heading">Your next steps <small>Small moments. Strong relationships.</small></div>
                {[['Priya Nair','Send the product brochure','Today · 5:00 PM'],['Robert Dsouza','Share the proposal','Tomorrow · 10:00 AM'],['Maria Joseph','Wish her a happy birthday','Friday · 9:00 AM']].map((r,i)=><div className="task-row" key={r[0]}><span className={`task-check t${i}`}>{i===0?'!':i===1?'↗':'✳'}</span><div><b>{r[0]}</b><small>{r[1]}</small><em>{r[2]}</em></div><MoreHorizontal size={14}/></div>)}
                <div className="screen-button">View all reminders <ArrowRight size={13}/></div>
              </>}
              {mode === 'ai' && <>
                <div className="ai-screen-head"><span className="ai-spark"><Sparkles size={16}/></span><div><b>Ask Doot</b><small>Your network, understood.</small></div><span className="ai-live">● READY</span></div>
                <div className="ai-question">Who wanted a demo at the expo?</div>
                <div className="ai-answer"><span className="ai-match">1 MATCH FOUND</span><div className="ai-person"><div className="avatar">RD</div><div><b>Robert Dsouza</b><small>Harbor Foods · Partnerships</small></div><span className="match-score">98%</span></div><p>Met at the Bengaluru Expo. He asked for a product demo and prefers morning meetings.</p><div className="ai-actions"><span>View profile</span><span>Plan follow-up ↗</span></div></div>
                <div className="ai-input">Ask about a person, meeting or promise… <Send size={14}/></div>
              </>}
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="device-home"/>
      </motion.div>
      <div className="device-orbit orbit-one"/><div className="device-orbit orbit-two"/>
      <div className="float-chip chip-one"><span className="chip-icon"><CheckCheck size={14}/></span><span><b>Promise kept</b><small>Proposal sent</small></span></div>
      <div className="float-chip chip-two"><span className="chip-icon chip-purple"><Users size={14}/></span><span><b>New connection</b><small>Robert saved your card</small></span></div>
    </motion.div>
  );
}

function MotionAtmosphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0, raf = 0;
    let pointer = { x: -1000, y: -1000 };
    let particles: { x:number; y:number; vx:number; vy:number; r:number; phase:number }[] = [];
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      canvas.style.width = '100%'; canvas.style.height = '100%';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = window.innerWidth < 700 ? 30 : 68;
      particles = Array.from({length:count},()=>({x:Math.random()*window.innerWidth,y:Math.random()*window.innerHeight,vx:(Math.random()-.5)*.22,vy:(Math.random()-.5)*.2,r:Math.random()*1.7+.35,phase:Math.random()*Math.PI*2}));
    };
    const move = (e:MouseEvent) => {
      pointer = {x:e.clientX,y:e.clientY};
      const hero = document.querySelector<HTMLElement>('.hero-visual');
      if(hero){const r=hero.getBoundingClientRect();const nx=(e.clientX-r.left)/r.width-.5;const ny=(e.clientY-r.top)/r.height-.5;hero.style.setProperty('--tilt-x',`${nx*4}deg`);hero.style.setProperty('--tilt-y',`${-ny*4}deg`);}
    };
    const draw = () => {
      frame += 1; ctx.clearRect(0,0,window.innerWidth,window.innerHeight);
      for (let i=0;i<particles.length;i++) {
        const p=particles[i]; p.x+=p.vx; p.y+=p.vy;
        if(p.x<-10)p.x=window.innerWidth+10; if(p.x>window.innerWidth+10)p.x=-10;
        if(p.y<-10)p.y=window.innerHeight+10; if(p.y>window.innerHeight+10)p.y=-10;
        const dx=p.x-pointer.x,dy=p.y-pointer.y,dist=Math.hypot(dx,dy);
        if(dist<150){p.x+=dx/(dist||1)*-.12;p.y+=dy/(dist||1)*-.12;}
        const alpha=.24+.36*(.5+.5*Math.sin(frame*.018+p.phase));
        ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle=`rgba(244,190,119,${alpha})`;ctx.fill();
        for(let j=i+1;j<particles.length;j++){const q=particles[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<112){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle=`rgba(221,171,118,${(1-d/112)*.105})`;ctx.lineWidth=.7;ctx.stroke();}}
      }
      if(!reduceMotion) raf=requestAnimationFrame(draw);
    };
    const onScroll=()=>{const progress=Math.min(1,window.scrollY/(document.documentElement.scrollHeight-window.innerHeight||1));document.documentElement.style.setProperty('--scroll-progress',`${progress*100}%`);document.documentElement.style.setProperty('--scroll-y',`${window.scrollY}px`);document.documentElement.style.setProperty('--hero-parallax',`${Math.min(window.scrollY,520)*.045}px`);};
    resize(); draw(); onScroll();
    window.addEventListener('resize',resize);window.addEventListener('mousemove',move,{passive:true});window.addEventListener('scroll',onScroll,{passive:true});
    const revealTargets=document.querySelectorAll('.section-heading,.compare-panel,.feature-layout,.explorer-grid,.explorer-detail,.ask-container,.orbit-layout,.trust-card,.price-card,.day-experience,.final-cta');
    revealTargets.forEach(el=>el.classList.add('motion-reveal'));
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('motion-in');observer.unobserve(entry.target);}}),{threshold:.12,rootMargin:'0px 0px -7% 0px'});
    revealTargets.forEach(el=>observer.observe(el));
    return()=>{cancelAnimationFrame(raf);window.removeEventListener('resize',resize);window.removeEventListener('mousemove',move);window.removeEventListener('scroll',onScroll);observer.disconnect();};
  },[]);
  return <canvas ref={canvasRef} className="cosmos-canvas" aria-hidden="true"/>;
}

function CheckCircleIcon(){ return <span className="tiny-check"><Check size={10}/></span>; }

export default function Home() {
  const [theme,setTheme] = useState('dark');
  const [activeFeature,setActiveFeature] = useState('card');
  const [comparison,setComparison] = useState(52);
  const [activeIntegration,setActiveIntegration] = useState('HubSpot');
  const [activeExplorer,setActiveExplorer] = useState(0);
  const [plan,setPlan] = useState('Pro');
  const [activeMoment,setActiveMoment] = useState(0);
  const [aiQuery,setAiQuery] = useState('Who wanted a demo at the expo?');
  const [aiAnswer,setAiAnswer] = useState('Robert Dsouza');
  const [mobileOpen,setMobileOpen] = useState(false);
  const current = useMemo(()=>features.find(f=>f.id===activeFeature) ?? features[0],[activeFeature]);
  const isLight = theme === 'light';
  const ask = (q:string) => { setAiQuery(q); setAiAnswer(q.toLowerCase().includes('meeting') ? 'Priya Nair' : q.toLowerCase().includes('promise') ? 'Robert Dsouza' : q.toLowerCase().includes('quiet') ? 'Nina Thomas' : 'Robert Dsouza'); setActiveFeature('ai'); };

  return (
    <main className={isLight ? 'site light' : 'site'}>
      <MotionAtmosphere/>
      <div className="scroll-progress"/>
      <div className="ambient ambient-a"/><div className="ambient ambient-b"/><div className="grain"/>
      <nav className="navbar container">
        <a href="#top" className="brand"><span className="brand-mark">d</span><span>doot<span className="brand-period">.</span></span></a>
        <div className={`nav-links ${mobileOpen?'nav-open':''}`}>
          <a href="#why" onClick={()=>setMobileOpen(false)}>Why Doot</a><a href="#features" onClick={()=>setMobileOpen(false)}>Features</a><a href="#ask" onClick={()=>setMobileOpen(false)}>Ask AI</a><a href="#plans" onClick={()=>setMobileOpen(false)}>Plans</a>
          <a href="#features" className="nav-mobile-cta">Explore Doot <ArrowUpRight size={15}/></a>
        </div>
        <div className="nav-right"><button className="theme-toggle" aria-label="Toggle theme" onClick={()=>setTheme(isLight?'dark':'light')}>{isLight?<Moon size={16}/>:<Sun size={16}/>}<span>{isLight?'Light':'Dark'}</span></button><a href="#plans" className="nav-cta">Get started <ArrowUpRight size={15}/></a><button className="menu-toggle" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen?<X/>:<Menu/>}</button></div>
      </nav>

      <section className="hero container" id="top">
        <div className="hero-copy">
          <motion.div className="eyebrow" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}}><span className="eyebrow-dot"/> YOUR DIGITAL BUSINESS CARD + RELATIONSHIP MEMORY</motion.div>
          <motion.h1 initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{delay:.1}}>Meet once.<br/><span className="serif-accent">Stay remembered.</span></motion.h1>
          <motion.p className="hero-lede" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.2}}>The little details make the biggest connections. Share your card, remember every conversation, and follow through — without letting a good connection fade.</motion.p>
          <motion.div className="hero-actions" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{delay:.3}}><a className="button button-primary" href="#features">Explore the experience <ArrowUpRight size={17}/></a><a className="text-link" href="#day">See a day with Doot <ArrowDown size={15}/></a></motion.div>
          <div className="hero-proof"><div className="avatar-stack"><span>AM</span><span>RD</span><span>PN</span><span>+ </span></div><div><b>Every connection has a story.</b><small>Give yours a place to live.</small></div></div>
        </div>
        <div className="hero-visual"><div className="hero-constellation" aria-hidden="true"><span className="constellation-node node-a">AM</span><span className="constellation-node node-b">RD</span><span className="constellation-node node-c">PN</span><span className="constellation-node node-d">✳</span><svg viewBox="0 0 620 560" preserveAspectRatio="none"><path d="M80 160 C180 70 225 190 300 260 S430 380 545 150"/><path d="M100 430 C210 360 220 150 430 115"/><path d="M80 160 C160 300 300 390 500 420"/></svg></div><div className="hero-visual-label label-top"><span className="pulse-dot"/> YOUR RELATIONSHIP, IN MOTION</div><Device mode="card" theme={theme}/><div className="hero-visual-label label-bottom">SCROLL TO EXPLORE <ArrowDown size={12}/></div><div className="hero-star star-a">✳</div><div className="hero-star star-b">✧</div></div>
        <div className="hero-bottomline"><span>01 / A BETTER WAY TO CONNECT</span><span>MADE FOR THE MOMENTS AFTER HELLO <ArrowDown size={13}/></span></div>
      </section>

      <section className="ticker"><div className="ticker-track">{Array.from({length:2},(_,i)=><div className="ticker-group" key={i}><span>SHARE IN A TAP</span><i>✳</i><span>CAPTURE THE CONTEXT</span><i>✳</i><span>REMEMBER THE PROMISE</span><i>✳</i><span>MAKE THE NEXT MOVE</span><i>✳</i></div>)}</div></section>

      <section className="section why-section container" id="why">
        <div className="section-heading"><div><div className="eyebrow">02 — THE MOMENT AFTER HELLO</div><h2>Good connections<br/>deserve <span className="serif-accent">more than a card.</span></h2></div><p>You meet someone brilliant. You exchange details. Then life gets busy. Doot keeps the person, the context and the next step together.</p></div>
        <div className="compare-panel">
          <div className="compare-side compare-before"><div className="compare-label"><span className="compare-x">×</span> WITHOUT DOOT</div><h3>Another card.<br/>Another forgotten promise.</h3><div className="paper-pile"><div className="paper paper-a"><b>ROBERT D.</b><small>Harbor Foods</small><span>+91 98•••</span></div><div className="paper paper-b"><b>PRIYA NAIR</b><small>Product · Kitebridge</small><span>priya@•••</span></div><div className="paper paper-c"><b>ARJUN M.</b><small>Founder</small><span>Call next week?</span></div><div className="loose-note">“I’ll send it Monday…”</div></div><div className="compare-foot"><span className="muted-dot"/> Names without context. Promises left behind.</div></div>
          <div className="compare-divider" style={{left:`${comparison}%`}}><div className="compare-handle">↔</div></div>
          <div className="compare-side compare-after" style={{clipPath:`inset(0 0 0 ${comparison}%)`}}><div className="compare-label"><span className="compare-check">✓</span> WITH DOOT</div><h3>One living memory<br/>for every connection.</h3><div className="memory-cards"><div className="memory-card"><span className="memory-avatar amber">RD</span><div><b>Robert Dsouza</b><small>Met at the expo · Wants a demo</small><em>Follow up today</em></div><ArrowUpRight size={15}/></div><div className="memory-card"><span className="memory-avatar violet">PN</span><div><b>Priya Nair</b><small>Brochure promised</small><em>Due tomorrow</em></div><ArrowUpRight size={15}/></div><div className="memory-card"><span className="memory-avatar green">AM</span><div><b>Arjun Mehta</b><small>Google Meet booked</small><em>Friday · 11:00 AM</em></div><ArrowUpRight size={15}/></div></div><div className="compare-foot"><span className="green-dot"/> People, context and next steps — together.</div></div>
          <input aria-label="Drag to compare without Doot and with Doot" className="compare-range" type="range" min="8" max="92" value={comparison} onChange={e=>setComparison(Number(e.target.value))}/>
          <div className="compare-instruction"><span>← THE OLD WAY</span><span>DRAG TO REVEAL</span><span>THE DOOT WAY →</span></div>
        </div>
      </section>

      <section className="section feature-section" id="features"><div className="container">
        <div className="section-heading"><div><div className="eyebrow">03 — ONE APP. EVERY FOLLOW-THROUGH.</div><h2>From first hello<br/>to <span className="serif-accent">what happens next.</span></h2></div><p>Not another place to store names. A thoughtful companion for every step of building a relationship.</p></div>
        <div className="feature-layout"><div className="feature-list">{features.map((f,i)=>{const Icon=f.icon;return <button key={f.id} className={`feature-tab ${activeFeature===f.id?'active':''}`} onClick={()=>setActiveFeature(f.id)}><span className="feature-number">0{i+1}</span><span className="feature-tab-icon"><Icon size={18}/></span><span className="feature-tab-title">{f.screen}</span><ArrowUpRight size={15} className="feature-arrow"/></button>})}<div className="feature-explorer-link"><span>13 more ways to stay connected</span><a href="#all-features">Open all features <ArrowRight size={14}/></a></div></div>
          <div className="feature-stage"><div className="stage-orb orb-a"/><div className="stage-orb orb-b"/><div className="stage-copy"><AnimatePresence mode="wait"><motion.div key={current.id} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.25}}><div className="eyebrow">{current.eyebrow}</div><h3>{current.title}</h3><p>{current.copy}</p><div className="stage-pills"><span><Check size={12}/> Made to feel effortless</span><span><Sparkles size={12}/> Thoughtful by design</span></div></motion.div></AnimatePresence></div><div className="stage-device"><Device mode={activeFeature} theme={theme}/></div><div className="stage-caption"><span>LIVE PRODUCT PREVIEW</span><span>0{features.findIndex(f=>f.id===activeFeature)+1} / 06</span></div></div></div>
      </div></section>

      <section className="section all-features-section container" id="all-features"><div className="section-heading"><div><div className="eyebrow">03B — THE FEATURE EXPLORER</div><h2>Thirteen more ways<br/><span className="serif-accent">to keep the thread.</span></h2></div><p>Go deeper into the moments that turn a new contact into a lasting relationship. Select any feature to see what it helps you do.</p></div><div className="explorer-grid">{explorerFeatures.map((f,i)=><button key={f.name} className={`explorer-item ${activeExplorer===i?'explorer-active':''}`} onClick={()=>setActiveExplorer(i)}><span className="explorer-index">{String(i+1).padStart(2,'0')}</span><span className="explorer-item-name">{f.name}</span><ArrowUpRight size={14}/></button>)}</div><div className="explorer-detail"><span className="eyebrow">{explorerFeatures[activeExplorer].group} · FEATURE {String(activeExplorer+1).padStart(2,'0')}</span><h3>{explorerFeatures[activeExplorer].name}</h3><p>{explorerFeatures[activeExplorer].detail}</p><span className="explorer-detail-mark"><Sparkles size={16}/> ONE MORE WAY TO STAY REMEMBERED</span></div></section>

      <section className="section ask-section" id="ask"><div className="container ask-container"><div className="ask-copy"><div className="eyebrow">04 — MEET YOUR RELATIONSHIP MEMORY</div><h2>“Who was that<br/>person who <span className="serif-accent">…?</span>”</h2><p>Ask the way you remember. Doot looks through your own contacts, notes, meetings and promises — and brings the right person back to mind.</p><div className="ask-chips"><button onClick={()=>ask('Who wanted a demo at the expo?')}>Who wanted a demo?</button><button onClick={()=>ask('When is my next meeting?')}>When do I meet Priya?</button><button onClick={()=>ask('What promise do I owe?')}>What do I owe them?</button><button onClick={()=>ask('Who should I reconnect with?')}>Who went quiet?</button></div><div className="privacy-note"><LockKeyhole size={14}/> Your data. Your network. Your answer.</div></div>
          <div className="ask-demo"><div className="ask-demo-top"><span><span className="ai-spark"><Sparkles size={14}/></span> DOOT AI</span><span className="demo-status">● DEMO MODE</span></div><div className="chat-thread"><div className="chat-date">A LITTLE HELP FROM YOUR MEMORY</div><div className="chat-bubble user-bubble">{aiQuery}</div><div className="thinking-row"><span className="thinking-dots"><i/><i/><i/></span><small>Looking through your connections…</small></div><motion.div className="chat-result" key={aiAnswer+aiQuery} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}><div className="result-top"><span className="result-icon"><Sparkles size={13}/></span><span>HERE’S WHO I FOUND</span><span className="result-match">98% MATCH</span></div><div className="result-person"><div className="avatar">{aiAnswer==='Priya Nair'?'PN':aiAnswer==='Nina Thomas'?'NT':'RD'}</div><div><b>{aiAnswer}</b><small>{aiAnswer==='Priya Nair'?'Kitebridge · Product':aiAnswer==='Nina Thomas'?'Independent consultant':'Harbor Foods · Partnerships'}</small></div><ArrowUpRight size={16}/></div><p>{aiAnswer==='Priya Nair'?'You have a Google Meet scheduled and a brochure to share.':aiAnswer==='Nina Thomas'?'Last connected 48 days ago. You met at the Design Circle meetup.':'Met at the Bengaluru Expo. Asked for a product demo and prefers morning meetings.'}</p><div className="result-actions"><button onClick={()=>setAiQuery('Show me the full contact profile')}>View profile</button><button onClick={()=>setAiQuery('Draft a follow-up message')}>Plan a follow-up <ArrowUpRight size={12}/></button></div></motion.div></div><div className="chat-compose"><input aria-label="Ask Doot a question" value={aiQuery} onChange={e=>setAiQuery(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')ask(aiQuery)}} placeholder="Ask about a person, meeting or promise…"/><button aria-label="Send demo question" onClick={()=>ask(aiQuery)}><ArrowUpRight size={16}/></button></div></div>
        </div></section>

      <section className="section ecosystem-section container" id="explorer"><div className="section-heading"><div><div className="eyebrow">05 — YOUR TOOLS, IN THEIR ORBIT</div><h2>Fits into the way<br/><span className="serif-accent">your team works.</span></h2></div><p>Move contacts into the tools you already use. Choose a destination to see how your connections travel with you.</p></div>
        <div className="orbit-layout"><div className="orbit-scene"><div className="orbit-ring ring-1"/><div className="orbit-ring ring-2"/><div className="orbit-ring ring-3"/><div className="orbit-center"><span className="brand-mark">d</span><b>doot</b><small>YOUR NETWORK</small></div>{integrationNames.map((name,i)=><button key={name} className={`orbit-node node-${i} ${activeIntegration===name?'selected':''}`} onClick={()=>setActiveIntegration(name)} aria-label={`Select ${name}`}><span>{name==='HubSpot'?'H':name==='Pipedrive'?'P':name==='Zoho'?'Z':name==='GoHighLevel'?'G':name==='Zapier'?'✳':name==='CSV export'?'▤':name==='ChatGPT'?'✧':'C'}</span><small>{name}</small></button>)}</div><div className="integration-detail"><div className="eyebrow">CONNECTED DESTINATION</div><div className="integration-logo">{activeIntegration.slice(0,1)}</div><h3>{activeIntegration}</h3><p>{activeIntegration==='CSV export'?'Take a clean spreadsheet of selected contacts wherever your workflow needs it.':activeIntegration==='ChatGPT'||activeIntegration==='Claude'?'Connect your contacts through MCP and work with your own relationship context.':`Send selected Doot contacts into ${activeIntegration}, keeping your team’s follow-through close to the work.`}</p><div className="integration-flow"><span>DOOT CONTACTS</span><ArrowRight size={15}/><span>{activeIntegration.toUpperCase()}</span></div><small className="integration-footnote">Illustrative integration preview · availability depends on setup</small></div></div>
      </section>

      <section className="section trust-section"><div className="container"><div className="trust-heading"><div className="eyebrow">06 — GOOD CONNECTIONS NEED TRUST</div><h2>Thoughtful with your<br/><span className="serif-accent">people and their details.</span></h2></div><div className="trust-grid"><div className="trust-card"><span className="trust-icon"><WifiOff/></span><h3>Ready when you are.</h3><p>Cards, contacts and notes can be available offline. Changes sync when you’re back online.</p><span className="trust-meta">OFFLINE FRIENDLY</span></div><div className="trust-card"><span className="trust-icon"><Fingerprint/></span><h3>Your network stays yours.</h3><p>Ask AI works with your own saved contacts and context — not a public people search.</p><span className="trust-meta">YOUR DATA, YOURS</span></div><div className="trust-card"><span className="trust-icon"><ShieldCheck/></span><h3>You stay in control.</h3><p>Review contact details before saving. Messages open ready to edit; you press send.</p><span className="trust-meta">HUMAN APPROVAL</span></div></div></div></section>

      <section className="section pricing-section container" id="plans"><div className="section-heading"><div><div className="eyebrow">07 — START WHERE YOU ARE</div><h2>Make room for<br/><span className="serif-accent">better connections.</span></h2></div><p>Start with the essentials. Grow into a richer relationship memory as your network grows.</p></div><div className="pricing-grid">{[{name:'Free',price:'₹0',desc:'A lovely place to begin.',items:['1 digital card','QR and link sharing','Up to 20 scans / month','Basic notes']},{name:'Basic',price:'₹199',desc:'For a growing circle.',items:['Up to 3 digital cards','Up to 200 scans / month','Tags and contact organisation','Export to phone']},{name:'Pro',price:'₹499',desc:'For people who connect for a living.',items:['Up to 5 branded cards','Unlimited scans and tags','Contact enrichment','Unlimited AI Notetaker']}].map((p,i)=><button key={p.name} onClick={()=>setPlan(p.name)} className={`price-card ${plan===p.name?'price-selected':''} ${p.name==='Pro'?'price-pro':''}`}><div className="price-card-top"><span>{p.name==='Pro'?'MOST ROOM TO GROW':p.name==='Basic'?'A LITTLE MORE':'THE ESSENTIALS'}</span>{plan===p.name&&<span className="selected-mark"><Check size={12}/> SELECTED</span>}</div><h3>{p.name}</h3><p>{p.desc}</p><div className="price"><b>{p.price}</b><span>{i===0?' forever':' / month'}</span></div>{i>0&&<small className="trial-note">Includes a 1-week free trial</small>}<div className="price-divider"/>{p.items.map(item=><span className="price-feature" key={item}><Check size={14}/>{item}</span>)}<span className="price-choose">{plan===p.name?'Your selected plan':'Choose '+p.name} <ArrowUpRight size={14}/></span></button>)}</div><p className="pricing-disclaimer">Indicative catalogue pricing, to be confirmed before launch. Plan contents may change.</p></section>

      <section className="section day-section" id="day"><div className="container"><div className="section-heading"><div><div className="eyebrow">08 — A DAY, HELD TOGETHER</div><h2>From hello to<br/><span className="serif-accent">follow-through.</span></h2></div><p>One working day. Five little moments. A lot less left to chance. Tap a moment to see how Doot keeps the story moving.</p></div><div className="day-experience"><div className="day-timeline">{journey.map((j,i)=>{const Icon=j.icon;return <button className={`day-moment ${activeMoment===i?'moment-active':''}`} onClick={()=>{setActiveMoment(i);setActiveFeature(i===0?'follow':i===1?'share':i===2?'notes':i===3?'ai':'follow')}} key={j.time}><span className="moment-time">{j.time}</span><span className="moment-marker"><Icon size={16}/></span><span className="moment-text"><small>{j.tag}</small><b>{j.title}</b><em>{j.desc}</em></span><ArrowUpRight size={15}/></button>})}</div><div className="day-visual"><div className="day-visual-glow"/><div className="day-visual-top"><span>ONE DAY WITH DOOT</span><span>0{activeMoment+1} / 05</span></div><AnimatePresence mode="wait"><motion.div key={activeMoment} className="day-scene" initial={{opacity:0,scale:.94,y:10}} animate={{opacity:1,scale:1,y:0}} exit={{opacity:0,scale:1.02}}><div className="day-scene-icon">{(() => {const Icon=journey[activeMoment].icon;return <Icon size={32}/>})()}</div><span className="day-scene-time">{journey[activeMoment].time} {activeMoment<2?'AM':'PM'}</span><h3>{journey[activeMoment].title}</h3><p>{journey[activeMoment].desc}</p><div className="day-scene-line"><span/><i/><span/></div><small>THE LITTLE THINGS, REMEMBERED.</small></motion.div></AnimatePresence><div className="day-visual-bottom"><span>MEET ONCE.</span><span>STAY REMEMBERED. <Sparkles size={13}/></span></div></div></div></div></section>

      <section className="final-cta container"><div className="cta-glow"/><div className="eyebrow"><span className="eyebrow-dot"/> YOUR NEXT GREAT CONNECTION STARTS HERE</div><h2>Make the hello<br/><span className="serif-accent">mean something.</span></h2><p>Give every new connection a place to live — and every good intention a way forward.</p><a className="button button-primary" href="#top">Meet Doot <ArrowUpRight size={17}/></a><div className="cta-constellation"><span>✳</span><i/><span>✧</span><i/><span>✳</span><i/><span>✧</span></div></section>

      <footer className="footer container"><a href="#top" className="brand"><span className="brand-mark">d</span><span>doot<span className="brand-period">.</span></span></a><span className="footer-tagline">Meet once. Stay remembered.</span><div className="footer-links"><a href="#why">Why Doot</a><a href="#features">Features</a><a href="#plans">Plans</a><a href="#top">Back to top ↑</a></div><span className="footer-copy">© 2026 Doot. Built for better connections.</span></footer>
    </main>
  );
}
