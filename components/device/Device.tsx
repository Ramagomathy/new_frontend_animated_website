import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, CheckCheck, CheckCircleIcon, Clock3, MoreHorizontal, QrCode, ShieldCheck, Sparkles, Users } from 'lucide-react';
import AIScreen from './screens/AIScreen';
import CardScreen from './screens/CardScreen';
import SetupScreen from './screens/SetupScreen';
import ExplorerScreen from './screens/ExplorerScreen';

export default function Device({ mode, theme, featureIndex = 0 }: { mode: string; theme: string; featureIndex?: number }) {
  const landscape = mode === 'ai';
  const reduceMotion = useReducedMotion();
  const screenKey = mode === 'explorer' ? `${mode}-${featureIndex}` : mode;
  return (
    <motion.div
      layout={!reduceMotion}
      data-theme={theme}
      className={`device-wrap ${landscape ? 'device-landscape' : ''}`}
    >
      <div className="device-aura" />
      <motion.div layout={!reduceMotion} className={`device ${landscape ? 'landscape' : ''}`}>
        <div className="device-island"><span /></div>
        <div className="device-top"><span>9:41</span><span>●●●  ▰</span></div>
        <div className="device-screen">
          <AnimatePresence mode="wait">
            <motion.div
              key={screenKey}
              className="device-content"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: reduceMotion ? 0.12 : 0.35 }}
            >
              {mode === 'card' && <CardScreen />}
              {mode === 'setup' && <SetupScreen />}
              {mode === 'explorer' && <ExplorerScreen featureIndex={featureIndex} />}
              {mode === 'share' && <>
                <div className="screen-heading">Share your card <small>Let’s make a connection.</small></div>
                <div className="qr-panel"><div className="qr-code"><QrCode size={105} strokeWidth={1.3}/><span>DOOT</span></div><small>Scan to save Anna’s card</small><div className="online-pill"><i/> Available offline</div></div>
                <div className="share-grid">{[['WhatsApp','◉'],['Copy link','↗'],['NFC tag','⌁'],['Wallet','▣']].map(([a,b])=><div key={a}><b>{b}</b><small>{a}</small></div>)}</div>
                <div className="screen-footnote"><ShieldCheck size={13}/> No app needed to receive your card</div>
              </>}
              {mode === 'scan' && <>
                <div className="screen-heading">Add a connection <small>Point, scan, and you’re done.</small></div>
                <div className="scan-view"><div className="scan-corner tl"/><div className="scan-corner tr"/><div className="scan-corner bl"/><div className="scan-corner br"/><div className="scan-card"><b>ROBERT D’SOUZA</b><small>Partnerships · Harbor Foods</small><small>robert@harborfoods.co</small><small>+91 98765 43210</small></div><motion.div className="scan-beam" animate={reduceMotion ? { y: 0 } : { y: [0, 110, 0] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}/></div>
                <div className="saved-toast"><CheckCircleIcon/> Contact details found <span>98%</span></div>
                <div className="screen-button">Review contact <ArrowRight size={13}/></div>
              </>}
              {mode === 'notes' && <>
                <div className="screen-heading">Conversation notes <small>Client catch-up · Today, 1:00 PM</small></div>
                <div className="waveform">{Array.from({length:35},(_,i)=><motion.i key={i} animate={reduceMotion ? { height: 8 } : {height:[8,12+(i*7)%25,8]}} transition={{duration:.8+(i%5)*.12,repeat:Infinity,delay:i*.025}}/>)}</div>
                <div className="transcript"><span>TRANSCRIPT</span><p><b>Anna</b> Let’s get the proposal across by Friday.</p><p><b>Robert</b> Perfect. I’ll share the product list tomorrow.</p></div>
                <div className="summary-box"><b><Sparkles size={13}/> AI summary</b><p>Great conversation. Both sides have clear next steps.</p><div className="promise-row"><Check size={12}/> Send proposal · Friday</div><div className="promise-row"><Clock3 size={12}/> Product list · Tomorrow</div></div>
              </>}
              {mode === 'follow' && <>
                <div className="screen-heading">Your next steps <small>Small moments. Strong relationships.</small></div>
                {[['Priya Nair','Send the product brochure','Today · 5:00 PM'],['Robert Dsouza','Share the proposal','Tomorrow · 10:00 AM'],['Maria Joseph','Wish her a happy birthday','Friday · 9:00 AM']].map((r,i)=><div className="task-row" key={r[0]}><span className={`task-check t${i}`}>{i===0?'!':i===1?'↗':'✳'}</span><div><b>{r[0]}</b><small>{r[1]}</small><em>{r[2]}</em></div><MoreHorizontal size={14}/></div>)}
                <div className="screen-button">View all reminders <ArrowRight size={13}/></div>
              </>}
              {mode === 'ai' && <AIScreen />}
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="device-home" />
      </motion.div>
      <div className="device-orbit orbit-one" /><div className="device-orbit orbit-two" />
      <div className="float-chip chip-one"><span className="chip-icon"><CheckCheck size={14} /></span><span><b>Promise kept</b><small>Proposal sent</small></span></div>
      <div className="float-chip chip-two"><span className="chip-icon chip-purple"><Users size={14} /></span><span><b>New connection</b><small>Robert saved your card</small></span></div>
    </motion.div>
  );
}