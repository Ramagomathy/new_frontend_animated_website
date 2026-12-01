'use client';

import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, useInView, useReducedMotion } from 'framer-motion';
import {
  ArrowDown, ArrowRight, ArrowUpRight, AudioLines, Bell, CalendarDays, Check,
  CheckCheck, ChevronDown, CircleHelp, Clock3, Contact, Copy,
  Globe2, Linkedin, LockKeyhole, Menu, MessageCircle, Mic, Moon,
  Network, QrCode, ScanLine, Search, Send, Sparkles, Sun, Users, Wifi, WifiOff,
  X, Zap,
} from 'lucide-react';

import { features } from '@/data/features';
import { explorerFeatures } from '@/data/features';
import { integrationDescriptions, integrationNames } from '@/data/integrations';
import { journey } from '@/data/journey';
import MotionAtmosphere from '@/components/hero/MotionAtmosphere';
import Device from '@/components/device/Device';


const ComparisonPanel = memo(function ComparisonPanel() {
  const panelRef = useRef<HTMLDivElement>(null);
  const [comparison, setComparison] = useState(92);
  const [autoplay, setAutoplay] = useState(true);
  const isInView = useInView(panelRef, { amount: 0.2 });

  useEffect(() => {
    if (!autoplay || !isInView) return;

    let frame = 0;
    let startTime: number | null = null;
    let lastUpdate = 0;
    const duration = 6000;

    const animateComparison = (time: number) => {
      if (startTime === null) startTime = time;
      if (time - lastUpdate >= 1000 / 30) {
        const progress = ((time - startTime) % duration) / duration;
        const reveal = (1 - Math.cos(progress * Math.PI * 2)) / 2;
        setComparison(Math.round(92 - reveal * 84));
        lastUpdate = time;
      }
      frame = window.requestAnimationFrame(animateComparison);
    };

    frame = window.requestAnimationFrame(animateComparison);
    return () => window.cancelAnimationFrame(frame);
  }, [autoplay, isInView]);

  const stopAutoplay = () => setAutoplay(false);

  return (
    <div className="compare-panel" ref={panelRef}>
      <div className="compare-side compare-before"><div className="compare-label"><span className="compare-x">×</span> WITHOUT DOOT</div><h3>Another card.<br />Another forgotten promise.</h3><div className="paper-pile"><div className="paper paper-a"><b>ROBERT D.</b><small>Harbor Foods</small><span>+91 98•••</span></div><div className="paper paper-b"><b>PRIYA NAIR</b><small>Product · Kitebridge</small><span>priya@•••</span></div><div className="paper paper-c"><b>ARJUN M.</b><small>Founder</small><span>Call next week?</span></div><div className="loose-note">“I’ll send it Monday…”</div></div><div className="compare-foot"><span className="muted-dot" /> Names without context. Promises left behind.</div></div>
      <div className="compare-divider" style={{ left: `${comparison}%` }}><div className="compare-handle">↔</div></div>
      <div className="compare-side compare-after" style={{ clipPath: `inset(0 0 0 ${comparison}%)` }}><div className="compare-label"><span className="compare-check">✓</span> WITH DOOT</div><h3>One living memory<br />for every connection.</h3><div className="memory-cards"><div className="memory-card"><span className="memory-avatar amber">RD</span><div><b>Robert Dsouza</b><small>Met at the expo · Wants a demo</small><em>Follow up today</em></div><ArrowUpRight size={15} /></div><div className="memory-card"><span className="memory-avatar violet">PN</span><div><b>Priya Nair</b><small>Brochure promised</small><em>Due tomorrow</em></div><ArrowUpRight size={15} /></div><div className="memory-card"><span className="memory-avatar green">AM</span><div><b>Arjun Mehta</b><small>Google Meet booked</small><em>Friday · 11:00 AM</em></div><ArrowUpRight size={15} /></div></div><div className="compare-foot"><span className="green-dot" /> People, context and next steps — together.</div></div>
      <input aria-label="Drag to compare without Doot and with Doot" className="compare-range" type="range" min="8" max="92" value={comparison} onPointerDown={stopAutoplay} onFocus={stopAutoplay} onChange={e => setComparison(Number(e.target.value))} />
      <div className="compare-instruction"><span>← THE OLD WAY</span><button type="button" className="compare-play-toggle" onClick={() => setAutoplay(!autoplay)} aria-label={autoplay ? 'Pause comparison demo' : 'Play comparison demo'}>{autoplay ? 'PAUSE DEMO' : 'PLAY DEMO'}</button><span>THE DOOT WAY →</span></div>
    </div>
  );
});

function CheckCircleIcon() { return <span className="tiny-check"><Check size={10} /></span>; }

export default function Home() {
  const [theme, setTheme] = useState('dark');
  const [activeFeature, setActiveFeature] = useState('card');
  const [activeIntegration, setActiveIntegration] = useState('HubSpot');
  const [activeExplorer, setActiveExplorer] = useState(0);
  const [explorerPaused, setExplorerPaused] = useState(false);
  const [coreFeaturePaused, setCoreFeaturePaused] = useState(false);
  const [plan, setPlan] = useState('Pro');
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');
  const [activeMoment, setActiveMoment] = useState(0);
  const [dayHoverPaused, setDayHoverPaused] = useState(false);
  const [dayFocusPaused, setDayFocusPaused] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeChapter, setActiveChapter] = useState('top');
  const reduceMotion = useReducedMotion();
  const explorerSectionRef = useRef<HTMLElement>(null);
  const coreFeaturesRef = useRef<HTMLElement>(null);
  const pricingSectionRef = useRef<HTMLElement>(null);
  const daySectionRef = useRef<HTMLElement>(null);
  const explorerInView = useInView(explorerSectionRef, { amount: 0.15 });
  const coreFeaturesInView = useInView(coreFeaturesRef, { amount: 0.15 });
  const pricingInView = useInView(pricingSectionRef, { amount: 0.2, once: true });
  const dayInView = useInView(daySectionRef, { amount: 0.2 });
  const current = useMemo(() => features.find(f => f.id === activeFeature) ?? features[0], [activeFeature]);
  const isLight = theme === 'light';
  const explorerGroups = [
    { label: 'CAPTURE & REMEMBER', start: 0, end: 4 },
    { label: 'FOLLOW THROUGH', start: 4, end: 8 },
    { label: 'ASK DOOT AI', start: 8, end: explorerFeatures.length },
  ];
  const explorerIcons = [Users, Network, CheckCheck, CalendarDays, MessageCircle, Sparkles, CalendarDays, CalendarDays, Bell, Check, Send, Sparkles, Clock3];
  const activeExplorerGroup = activeExplorer < 4 ? 0 : activeExplorer < 8 ? 1 : 2;
  const integrationSectionRef = useRef<HTMLElement>(null);
  const integrationSectionInView = useInView(integrationSectionRef, { amount: 0.15 });
  const deviceMode = activeChapter === 'features'
    ? 'explorer'
    : activeChapter === 'all-features'
      ? activeFeature
      : ({ top: 'card', why: 'setup', ask: 'ai', explorer: 'share', trust: 'card' }[activeChapter] ?? 'card');
  const activeJourneyMoment = journey[activeMoment];
  const ActiveMomentIcon = activeJourneyMoment.icon;

  const selectExplorerFeature = (index: number) => {
    setActiveExplorer(index);
  };

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('[data-device-story]');
    const observer = new IntersectionObserver((entries) => {
      const current = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (current) setActiveChapter(current.target.id);
    }, { rootMargin: '-40% 0px -40% 0px', threshold: [0, 0.2, 0.5] });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!integrationSectionInView) return;

    const timer = window.setInterval(() => {
      setActiveIntegration((currentIntegration) => {
        const currentIndex = integrationNames.indexOf(currentIntegration);
        return integrationNames[(currentIndex + 1) % integrationNames.length];
      });
    }, 4200);

    return () => window.clearInterval(timer);
  }, [integrationSectionInView]);

  useEffect(() => {
    if (!dayInView || dayHoverPaused || dayFocusPaused || reduceMotion) return;

    const timer = window.setInterval(() => {
      setActiveMoment((currentMoment) => (currentMoment + 1) % journey.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [dayFocusPaused, dayHoverPaused, dayInView, reduceMotion]);

  return (
    <main className={isLight ? 'site light' : 'site'}>
      <MotionAtmosphere />
      <div className="scroll-progress" />
      <div className="ambient ambient-a" /><div className="ambient ambient-b" /><div className="grain" />
      <nav className="navbar container">
        <a href="#top" className="brand"><span className="brand-mark">d</span><span>doot<span className="brand-period">.</span></span></a>
        <div className={`nav-links ${mobileOpen ? 'nav-open' : ''}`}>
          <a href="#why" onClick={() => setMobileOpen(false)}>Why Doot</a><a href="#features" onClick={() => setMobileOpen(false)}>Features</a><a href="#ask" onClick={() => setMobileOpen(false)}>Ask AI</a><a href="#plans" onClick={() => setMobileOpen(false)}>Plans</a>
          <a href="#features" className="nav-mobile-cta">Explore Doot <ArrowUpRight size={15} /></a>
        </div>
        <div className="nav-right"><button className="theme-toggle" aria-label="Toggle theme" onClick={() => setTheme(isLight ? 'dark' : 'light')}>{isLight ? <Moon size={16} /> : <Sun size={16} />}<span>{isLight ? 'Light' : 'Dark'}</span></button><a href="#plans" className="nav-cta">Get started <ArrowUpRight size={15} /></a><button className="menu-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen ? <X /> : <Menu />}</button></div>
      </nav>

      <LayoutGroup id="doot-story-phone">
        <div className="story-layout">
          <div className="story-content">
            <section className="hero container" id="top" data-device-story>
              <div className="hero-copy">
                <motion.div className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}><span className="eyebrow-dot" /> YOUR DIGITAL BUSINESS CARD + RELATIONSHIP MEMORY</motion.div>
                <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 }}>Meet once.<br /><span className="serif-accent">Stay remembered.</span></motion.h1>
                <motion.p className="hero-lede" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .2 }}>The little details make the biggest connections. Share your card, remember every conversation, and follow through — without letting a good connection fade.</motion.p>
                <motion.div className="hero-actions" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .3 }}><a className="button button-primary" href="#features">Explore the experience <ArrowUpRight size={17} /></a><a className="text-link" href="#day">See a day with Doot <ArrowDown size={15} /></a></motion.div>
                <div className="hero-proof"><div className="avatar-stack"><span>AM</span><span>RD</span><span>PN</span><span>+ </span></div><div><b>Every connection has a story.</b><small>Give yours a place to live.</small></div></div>
              </div>
              <div className="hero-bottomline"><span>01 / A BETTER WAY TO CONNECT</span><span>MADE FOR THE MOMENTS AFTER HELLO <ArrowDown size={13} /></span></div>
            </section>

            <section className="ticker"><div className="ticker-track">{Array.from({ length: 2 }, (_, i) => <div className="ticker-group" key={i}><span>SHARE IN A TAP</span><i>✳</i><span>CAPTURE THE CONTEXT</span><i>✳</i><span>REMEMBER THE PROMISE</span><i>✳</i><span>MAKE THE NEXT MOVE</span><i>✳</i></div>)}</div></section>

            <section className="section why-section container" id="why" data-device-story>
              <div className="section-heading"><div><div className="eyebrow">02 — THE MOMENT AFTER HELLO</div><h2>Good connections<br />deserve <span className="serif-accent">more than a card.</span></h2></div><p>You meet someone brilliant. You exchange details. Then life gets busy. Doot keeps the person, the context and the next step together.</p></div>
              <ComparisonPanel />
            </section>

            <section ref={explorerSectionRef} className={`section feature-section feature-explorer-section${explorerPaused ? ' paused' : ''}${explorerInView && !reduceMotion ? ' explorer-autoplay' : ''}`} id="features" data-device-story
              onPointerMove={(event) => {
                if (event.pointerType === 'mouse') setExplorerPaused(true);
              }}
              onPointerLeave={() => setExplorerPaused(false)}
              onFocusCapture={(event) => {
                if (event.target instanceof HTMLElement && event.target.matches(':focus-visible')) setExplorerPaused(true);
              }}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setExplorerPaused(false);
              }}>
              <div className="container">
                <div className="section-heading"><div><div className="eyebrow">03 — THE FEATURE EXPLORER</div><h2>Thirteen ways<br /><span className="serif-accent">to keep the thread.</span></h2></div><p>Go deeper into the moments that turn a first hello into a lasting relationship. Watch them play, or choose any one.</p></div>
                <div className="explorer-showcase">
                  <div className="explorer-phone-stage">
                    {activeChapter === 'features' ? (
                      <motion.div className="story-phone-shared" layoutId="story-phone" transition={{ layout: { duration: .75, ease: [0.22, 1, 0.36, 1] } }}>
                        <Device mode="explorer" theme={theme} featureIndex={activeExplorer} />
                      </motion.div>
                    ) : <div className="explorer-phone-placeholder" aria-hidden="true"><span>LIVE PRODUCT PREVIEW</span></div>}
                  </div>
                  <div className="explorer-feature-content">
                    <div className="explorer-controls">
                      <div className="explorer-groups" role="tablist" aria-label="Feature groups">
                        {explorerGroups.map((group, index) => <button key={group.label} role="tab" aria-selected={activeExplorerGroup === index} onClick={() => selectExplorerFeature(group.start)}><span>{String(group.start + 1).padStart(2, '0')}–{String(group.end).padStart(2, '0')}</span>{group.label}</button>)}
                      </div>
                      <div className="explorer-feature-list" role="tablist" aria-label="Doot features">
                        {explorerFeatures.slice(explorerGroups[activeExplorerGroup].start, explorerGroups[activeExplorerGroup].end).map((feature, offset) => {
                          const index = explorerGroups[activeExplorerGroup].start + offset;
                          const Icon = explorerIcons[index];
                          return <button key={feature.name} role="tab" aria-selected={activeExplorer === index} className="explorer-feature-row" onClick={() => selectExplorerFeature(index)} onAnimationEnd={(event) => {
                            if (event.animationName === 'bar' && activeExplorer === index && !explorerPaused && explorerInView && !reduceMotion) {
                              setActiveExplorer((currentIndex) => (currentIndex + 1) % explorerFeatures.length);
                            }
                          }}><span className="explorer-index">{String(index + 1).padStart(2, '0')}</span><span className="explorer-feature-icon"><Icon size={17} /></span><span>{feature.name}</span><ArrowUpRight size={14} />{activeExplorer === index && <span className="explorer-progress" aria-hidden="true" />}</button>;
                        })}
                      </div>
                      <div className="feature-explorer-link"><span>Six core features, one connected flow</span><a href="#all-features">Explore the core features <ArrowRight size={14} /></a></div>
                    </div>
                    <div className="explorer-detail explorer-story-detail" aria-live="polite">
                      <AnimatePresence mode="wait">
                        <motion.div key={activeExplorer} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .25 }}>
                          <span className="eyebrow">{explorerFeatures[activeExplorer].group} · FEATURE {String(activeExplorer + 1).padStart(2, '0')}</span>
                          <h3>{explorerFeatures[activeExplorer].name}</h3>
                          <p>{explorerFeatures[activeExplorer].detail}</p>
                          <span className="explorer-detail-mark"><Sparkles size={16} /> ONE APP. EVERY FOLLOW-THROUGH.</span>
                        </motion.div>
                      </AnimatePresence>
                      <div className="explorer-step-nav"><span>{String(activeExplorer + 1).padStart(2, '0')} / 13</span><div><button aria-label="Previous feature" onClick={() => selectExplorerFeature((activeExplorer + explorerFeatures.length - 1) % explorerFeatures.length)}><ArrowDown size={14} className="rotate-arrow" /></button><button aria-label="Next feature" onClick={() => selectExplorerFeature((activeExplorer + 1) % explorerFeatures.length)}><ArrowRight size={14} /></button></div></div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section ref={coreFeaturesRef} className={`section all-features-section core-feature-section container${coreFeaturesInView && !reduceMotion ? ' core-feature-autoplay' : ''}${coreFeaturePaused ? ' paused' : ''}`} id="all-features" data-device-story data-active-feature={activeFeature}
              onPointerMove={(event) => {
                if (event.pointerType === 'mouse') setCoreFeaturePaused(true);
              }}
              onPointerLeave={() => setCoreFeaturePaused(false)}
              onFocusCapture={(event) => {
                if (event.target instanceof HTMLElement && event.target.matches(':focus-visible')) setCoreFeaturePaused(true);
              }}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setCoreFeaturePaused(false);
              }}>
              <div className="section-heading"><div><div className="eyebrow">03B — ONE APP. EVERY FOLLOW-THROUGH.</div><h2>From first hello<br /><span className="serif-accent">to what happens next.</span></h2></div><p>Not another place to store names. A thoughtful companion for every step of building a relationship. Select a feature to see how it helps.</p></div>
              <div className="core-feature-tiles">{features.map((feature, index) => {
                const Icon = feature.icon; return <button key={feature.id} className={`core-feature-tile ${activeFeature === feature.id ? 'core-feature-active' : ''}`} onClick={() => setActiveFeature(feature.id)} aria-pressed={activeFeature === feature.id}>
                  <svg className="core-feature-progress" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false" onAnimationEnd={() => {
                    if (activeFeature === feature.id && coreFeaturesInView && !coreFeaturePaused && !reduceMotion) {
                      setActiveFeature(features[(index + 1) % features.length].id);
                    }
                  }}><path d="M 10 1 H 89 Q 99 1 99 11 V 89 Q 99 99 89 99 H 11 Q 1 99 1 89 V 11 Q 1 1 10 1 Z" pathLength="100" /></svg>
                  <span className="core-feature-index">{String(index + 1).padStart(2, '0')}</span><Icon size={18} /><span>{feature.screen}</span><ArrowUpRight size={14} /></button>
              })}</div>
              <div className="core-feature-detail" aria-live="polite"><span className="eyebrow">{current.eyebrow} · FEATURE {String(features.findIndex((feature) => feature.id === activeFeature) + 1).padStart(2, '0')}</span><h3>{current.title}</h3><p>{current.copy}</p><span className="explorer-detail-mark"><Sparkles size={15} /> ONE APP. EVERY FOLLOW-THROUGH.</span></div>
              <div className="feature-dashboard-scene" aria-label="Doot dashboard illustration">
                <div className="dashboard-panel dashboard-activity" data-feature="card"><span className="dashboard-label">YOUR NETWORK</span><strong>Connections growing<br />with every hello.</strong><div className="dashboard-chart"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div><div className="dashboard-chart-labels"><span>MON</span><span>WED</span><span>FRI</span><span>SUN</span></div></div>
                <div className="dashboard-panel dashboard-card-preview" data-feature="card"><div className="dashboard-brand">BRIGHTLEAF <span>✳</span></div><div className="dashboard-card-photo">AM</div><strong>Make good<br />things happen.</strong><small>ANNA MEHTA · FOUNDER</small><span className="dashboard-card-contact">anna@brightleaf.studio</span></div>
                <div className="dashboard-panel dashboard-contacts" data-feature="scan"><span className="dashboard-label">RECENT CONNECTIONS</span>{[['RD', 'Robert Dsouza', 'Expo · Wants a demo'], ['PN', 'Priya Nair', 'Brochure promised'], ['AM', 'Arjun Mehta', 'Meeting Friday']].map(([initials, name, note]) => <div className="dashboard-contact" key={name}><span>{initials}</span><div><b>{name}</b><small>{note}</small></div><ArrowUpRight size={13} /></div>)}</div>
                <div className="dashboard-panel dashboard-followups" data-feature="follow"><span className="dashboard-label">NEXT FOLLOW-UPS</span><div><Check size={12} /> Send brochure <small>TODAY</small></div><div><Clock3 size={12} /> Share proposal <small>TOMORROW</small></div><div><Sparkles size={12} /> Meet Priya <small>FRIDAY</small></div></div>
                <div className="dashboard-panel dashboard-commitments" data-feature="notes"><span className="dashboard-label">COMMITMENTS</span><div><CheckCheck size={12} /> Send the proposal <small>KEPT</small></div><div><Clock3 size={12} /> Product list <small>DUE</small></div><div><Users size={12} /> Intro to Maria <small>OPEN</small></div></div>
                <div className="dashboard-floating-actions" aria-label="Quick actions">
                  <span className="dashboard-action" data-feature="share"><QrCode size={18} /></span>
                  <span className="dashboard-action" data-feature="scan"><ScanLine size={18} /></span>
                  <span className="dashboard-action" data-feature="notes"><Mic size={18} /></span>
                  <span className="dashboard-action" data-feature="ai"><Sparkles size={18} /></span>
                </div>
                <span className="dashboard-orbit orbit-left" /><span className="dashboard-orbit orbit-right" />
              </div>
            </section>

            <section className="section ask-section" id="ask" data-device-story><div className="container ask-container"><div className="ask-copy"><div className="eyebrow">04 — MEET YOUR RELATIONSHIP MEMORY</div><h2>“Who was that<br />person who <span className="serif-accent">…?</span>”</h2><p>Ask the way you remember. Doot looks through your own contacts, notes, meetings and promises — and brings the right person back to mind.</p><div className="privacy-note"><LockKeyhole size={14} /> Your data. Your network. Your answer.</div></div>
              <div className="ask-device-stage" role="region" aria-label="Ask Doot live demo">
                {activeChapter === 'ask' && <motion.div className="story-phone-shared" layoutId="story-phone" transition={{ layout: { duration: .75, ease: [0.22, 1, 0.36, 1] } }}><Device mode="ai" theme={theme} /></motion.div>}
              </div>
            </div></section>

            <section ref={integrationSectionRef} className="section ecosystem-section container" id="explorer" data-device-story><div className="section-heading"><div><div className="eyebrow">05 — YOUR TOOLS, IN THEIR ORBIT</div><h2>Fits into the way<br /><span className="serif-accent">your team works.</span></h2></div><p>Watch Doot’s network orbit through its CRM, workflow, export and AI partners. Select any partner to explore how it fits your team.</p></div>
              <div className="orbit-layout"><div className="orbit-scene"><div className="orbit-ring ring-1" /><div className="orbit-ring ring-2" /><div className="orbit-ring ring-3" /><div className="orbit-center"><span className="brand-mark">d</span><b>doot</b><small>YOUR NETWORK</small></div>{integrationNames.map((name, i) => <button key={name} className={`orbit-node node-${i} ${activeIntegration === name ? 'selected' : ''}`} onClick={() => setActiveIntegration(name)} aria-label={`Select ${name}`} aria-pressed={activeIntegration === name}><span>{name === 'HubSpot' ? 'H' : name === 'Pipedrive' ? 'P' : name === 'Zoho' ? 'Z' : name === 'GoHighLevel' ? 'G' : name === 'Zapier' ? '✳' : name === 'CSV export' ? '▤' : name === 'ChatGPT' ? '✧' : 'C'}</span><small>{name}</small></button>)}</div><div className="integration-detail"><AnimatePresence mode="wait" initial={false}><motion.div key={activeIntegration} initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }} transition={{ duration: reduceMotion ? 0.12 : 0.3 }}><div className="eyebrow">PARTNER {String(integrationNames.indexOf(activeIntegration) + 1).padStart(2, '0')} / {String(integrationNames.length).padStart(2, '0')}</div><div className="integration-logo">{activeIntegration.slice(0, 1)}</div><h3>{activeIntegration}</h3><p>{integrationDescriptions[activeIntegration]}</p><div className="integration-flow"><span>DOOT CONTACTS</span><ArrowRight size={15} /><span>{activeIntegration.toUpperCase()}</span></div><small className="integration-footnote">Illustrative integration preview · availability depends on setup</small></motion.div></AnimatePresence></div></div>
            </section>

            <section className="section trust-section" id="trust" data-device-story><div className="container"><div className="trust-heading"><div className="eyebrow">06 — GOOD CONNECTIONS NEED TRUST</div><h2>Thoughtful with your<br /><span className="serif-accent">people and their details.</span></h2></div><div className="trust-grid">
              <article className="trust-card trust-card-offline">
                <div className="trust-visual trust-offline-visual" aria-hidden="true">
                  <div className="trust-phone"><span className="trust-phone-camera" /><WifiOff className="trust-wifi-off" /><Wifi className="trust-wifi-on" /></div>
                  <div className="trust-sync"><span className="trust-sync-dot" /><span className="trust-state-offline">OFFLINE · SAVED HERE</span><span className="trust-state-online">ONLINE · SYNCED</span></div>
                </div>
                <h3>Ready when you are.</h3><p>Cards, contacts and notes can be available offline. Changes sync when you’re back online.</p><span className="trust-meta">OFFLINE FRIENDLY</span>
              </article>
              <article className="trust-card trust-card-network">
                <div className="trust-visual trust-network-visual" aria-hidden="true">
                  <svg viewBox="0 0 180 72" role="presentation"><path className="trust-network-link link-one" d="M90 36 42 17" /><path className="trust-network-link link-two" d="m90 36 48-19" /><path className="trust-network-link link-three" d="M90 36 44 57" /><path className="trust-network-link link-four" d="m90 36 47 21" /><circle className="trust-network-node node-center" cx="90" cy="36" r="13" /><circle className="trust-network-node node-one" cx="42" cy="17" r="7" /><circle className="trust-network-node node-two" cx="138" cy="17" r="7" /><circle className="trust-network-node node-three" cx="44" cy="57" r="7" /><circle className="trust-network-node node-four" cx="137" cy="57" r="7" /></svg>
                  <span className="trust-network-label">YOUR PEOPLE, CONNECTED</span>
                </div>
                <h3>Your network stays yours.</h3><p>Ask AI works with your own saved contacts and context — not a public people search.</p><span className="trust-meta">YOUR DATA, YOURS</span>
              </article>
              <article className="trust-card trust-card-control">
                <div className="trust-visual trust-approval-visual" aria-hidden="true">
                  <div className="trust-message"><span className="trust-message-label">MESSAGE PREVIEW</span><span className="trust-message-copy">Great meeting you, Alex. Let’s find a time to talk.</span><span className="trust-approval-action"><span className="trust-approval-check">✓</span> Review &amp; send</span></div>
                  <span className="trust-approval-caption">YOU’RE ALWAYS IN CONTROL</span>
                </div>
                <h3>You stay in control.</h3><p>Review contact details before saving. Messages open ready to edit; you press send.</p><span className="trust-meta">HUMAN APPROVAL</span>
              </article>
            </div></div></section>
          </div>
          {!['features', 'all-features', 'plans', 'ask', 'explorer', 'trust'].includes(activeChapter) && <aside className="story-device-rail" aria-label="Doot app preview">
            <div className="story-device-inner">
              <div className="hero-constellation" aria-hidden="true"><span className="constellation-node node-a">AM</span><span className="constellation-node node-b">RD</span><span className="constellation-node node-c">PN</span><span className="constellation-node node-d">✳</span><svg viewBox="0 0 620 560" preserveAspectRatio="none"><path d="M80 160 C180 70 225 190 300 260 S430 380 545 150" /><path d="M100 430 C210 360 220 150 430 115" /><path d="M80 160 C160 300 300 390 500 420" /></svg></div>
              <div className="hero-visual-label label-top"><span className="pulse-dot" /> YOUR RELATIONSHIP, IN MOTION</div>
              <motion.div className="story-phone-shared" layoutId="story-phone" transition={{ layout: { duration: .75, ease: [0.22, 1, 0.36, 1] } }}>
                <Device mode={deviceMode} theme={theme} featureIndex={activeExplorer} />
              </motion.div>
              <div className="hero-visual-label label-bottom">SCROLL TO EXPLORE <ArrowDown size={12} /></div>
              <div className="hero-star star-a">✳</div><div className="hero-star star-b">✧</div>
            </div>
          </aside>}
        </div>
      </LayoutGroup>

      <section ref={pricingSectionRef} className="section pricing-section container" id="plans" data-device-story>
        <div className="section-heading">
          <div><div className="eyebrow">07 — START WHERE YOU ARE</div><h2>Make room for<br /><span className="serif-accent">better connections.</span></h2></div>
          <p>Start with the essentials. Grow into a richer relationship memory as your network grows.</p>
        </div>
        <div className="billing-selector" role="group" aria-label="Billing period">
          <button type="button" className={billingPeriod === 'monthly' ? 'billing-option billing-option-active' : 'billing-option'} aria-pressed={billingPeriod === 'monthly'} onClick={() => setBillingPeriod('monthly')}>Monthly</button>
          <button type="button" className={billingPeriod === 'yearly' ? 'billing-option billing-option-active' : 'billing-option'} aria-pressed={billingPeriod === 'yearly'} onClick={() => setBillingPeriod('yearly')}>Yearly <span>12× monthly</span></button>
        </div>
        <div className="pricing-grid">
          {[
            { name: 'Free', monthlyPrice: 0, desc: 'A lovely place to begin.', items: ['1 digital card', 'QR and link sharing', 'Up to 20 scans / month', 'Basic notes'] },
            { name: 'Basic', monthlyPrice: 199, desc: 'For a growing circle.', items: ['Up to 3 digital cards', 'Up to 200 scans / month', 'Tags and contact organisation', 'Export to phone'] },
            { name: 'Pro', monthlyPrice: 499, desc: 'For people who connect for a living.', items: ['Up to 5 branded cards', 'Unlimited scans and tags', 'Contact enrichment', 'Unlimited AI Notetaker'] },
          ].map((p, planIndex) => {
            const isSelected = plan === p.name;
            const isPro = p.name === 'Pro';
            const price = p.monthlyPrice * (billingPeriod === 'yearly' ? 12 : 1);
            return (
              <button type="button" key={p.name} onClick={() => setPlan(p.name)} aria-pressed={isSelected} className={`price-card price-${p.name.toLowerCase()}${isSelected ? ' price-selected' : ''}`}>
                {isPro && <span className="price-pro-glow" aria-hidden="true" />}
                <div className="price-card-top"><span>{isPro ? 'MOST ROOM TO GROW' : p.name === 'Basic' ? 'A LITTLE MORE' : 'THE ESSENTIALS'}</span>{isSelected && <span className="selected-mark"><Check size={12} /> SELECTED</span>}</div>
                <h3>{p.name}{isPro && <> <span className="price-pro-badge">PRO</span><Sparkles className="price-pro-sparkle" size={17} aria-hidden="true" /></>}</h3>
                <p>{p.desc}</p>
                <div className="price">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.b key={`${p.name}-${billingPeriod}`} initial={reduceMotion ? false : { opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -7 }} transition={{ duration: reduceMotion ? 0.01 : 0.22 }}>₹{price.toLocaleString('en-IN')}</motion.b>
                  </AnimatePresence>
                  <span>{p.monthlyPrice === 0 ? ' forever' : ` / ${billingPeriod === 'monthly' ? 'month' : 'year'}`}</span>
                </div>
                {p.monthlyPrice > 0 && <small className="trial-note">{billingPeriod === 'yearly' ? 'Billed annually · 1-week free trial' : 'Includes a 1-week free trial'}</small>}
                <div className="price-divider" />
                {p.items.map((item, featureIndex) => (
                  <motion.span key={item} className={`price-feature${isPro ? ' price-feature-pro' : ''}`} initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={reduceMotion || pricingInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }} transition={{ duration: reduceMotion ? 0.01 : 0.35, delay: reduceMotion ? 0 : 0.2 + planIndex * 0.45 + featureIndex * 0.09 }}>
                    <Check size={14} />{item}
                  </motion.span>
                ))}
                <span className="price-choose">{isSelected ? 'Your selected plan' : `Choose ${p.name}`} <ArrowUpRight size={14} /></span>
              </button>
            );
          })}
        </div>
        <p className="pricing-disclaimer">Indicative catalogue pricing, to be confirmed before launch. Plan contents may change.</p>
      </section>

      <section ref={daySectionRef} className="section day-section" id="day">
        <div className="container">
          <div className="section-heading">
            <div><div className="eyebrow">08 — A DAY, HELD TOGETHER</div><h2>From hello to<br /><span className="serif-accent">follow-through.</span></h2></div>
            <p>One working day. Five little moments. A lot less left to chance. Tap a moment to see how Doot keeps the story moving.</p>
          </div>
          <div
            className="day-experience"
            onPointerEnter={(event) => {
              if (event.pointerType !== 'touch') setDayHoverPaused(true);
            }}
            onPointerLeave={() => setDayHoverPaused(false)}
            onFocusCapture={(event) => {
              if (event.target instanceof HTMLElement && event.target.matches(':focus-visible')) setDayFocusPaused(true);
            }}
            onBlurCapture={(event) => {
              if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) setDayFocusPaused(false);
            }}
          >
            <div className="day-timeline">
              {journey.map((moment, index) => {
                const Icon = moment.icon;
                const selected = activeMoment === index;
                return (
                  <button
                    type="button"
                    className={`day-moment${selected ? ' moment-active' : ''}`}
                    onClick={() => {
                      setActiveMoment(index);
                      setActiveFeature(index === 0 ? 'follow' : index === 1 ? 'share' : index === 2 ? 'notes' : index === 3 ? 'ai' : 'follow');
                    }}
                    aria-pressed={selected}
                    key={moment.time}
                  >
                    <span className="moment-time">{moment.time}</span>
                    <span className="moment-marker"><Icon size={16} /></span>
                    <span className="moment-text"><small>{moment.tag}</small><b>{moment.title}</b><em>{moment.desc}</em></span>
                    <ArrowUpRight size={15} />
                  </button>
                );
              })}
            </div>
            <div className="day-visual" aria-live="polite">
              <div className="day-visual-glow" />
              <div className="day-visual-top"><span>ONE DAY WITH DOOT</span><time className="day-clock" dateTime={activeJourneyMoment.time}>{activeJourneyMoment.time}</time></div>
              <div className="day-progress" role="progressbar" aria-label="Selected moment in the day" aria-valuemin={1} aria-valuemax={journey.length} aria-valuenow={activeMoment + 1}>
                <motion.span className="day-progress-fill" animate={{ scaleX: activeMoment / (journey.length - 1) }} transition={{ duration: reduceMotion ? 0.01 : 0.45, ease: 'easeInOut' }} />
                <span className="day-progress-steps">{journey.map((moment, index) => <i key={moment.time} className={index <= activeMoment ? 'progress-step progress-step-active' : 'progress-step'} />)}</span>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeMoment}
                  className="day-scene"
                  initial={reduceMotion ? false : { opacity: 0, scale: .94, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.02 }}
                  transition={{ duration: reduceMotion ? 0.01 : .35 }}
                >
                  <div className="day-scene-icon"><ActiveMomentIcon size={32} /></div>
                  <span className="day-scene-time">MOMENT 0{activeMoment + 1}</span>
                  <h3>{activeJourneyMoment.title}</h3>
                  <p>{activeJourneyMoment.desc}</p>
                  <div className="day-scene-line"><span /><i /><span /></div>
                  <small>THE LITTLE THINGS, REMEMBERED.</small>
                </motion.div>
              </AnimatePresence>
              <div className="day-visual-bottom"><span>MEET ONCE.</span><span>STAY REMEMBERED. <Sparkles size={13} /></span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="final-cta container"><div className="cta-glow" /><div className="eyebrow"><span className="eyebrow-dot" /> YOUR NEXT GREAT CONNECTION STARTS HERE</div><h2>Make the hello<br /><span className="serif-accent">mean something.</span></h2><p>Give every new connection a place to live — and every good intention a way forward.</p><a className="button button-primary" href="#top">Meet Doot <ArrowUpRight size={17} /></a><div className="cta-constellation"><span>✳</span><i /><span>✧</span><i /><span>✳</span><i /><span>✧</span></div></section>

      <footer className="footer container"><a href="#top" className="brand"><span className="brand-mark">d</span><span>doot<span className="brand-period">.</span></span></a><span className="footer-tagline">Meet once. Stay remembered.</span><div className="footer-links"><a href="#why">Why Doot</a><a href="#features">Features</a><a href="#plans">Plans</a><a href="#top">Back to top ↑</a></div><span className="footer-copy">© 2026 Doot. Built for better connections.</span></footer>
    </main>
  );
}
