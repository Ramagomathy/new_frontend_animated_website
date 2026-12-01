'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, MapPin, QrCode, ShieldCheck, Sparkles, UserRound, Wallet } from 'lucide-react';

export default function SetupScreen() {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isPlaying) return;

    const timer = window.setInterval(() => {
      setStep((current) => (current + 1) % 6);
    }, 1800);

    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const progress = Math.min(step + 1, 5);

  return (
    <div className="setup-screen">
      <div className="setup-header">
        <div className="setup-title">Your card, ready in five steps.</div>
        <span>{step === 5 ? 'ALL SET' : `STEP ${step + 1} OF 5`}</span>
        <button type="button" className="setup-play-toggle" onClick={() => setIsPlaying((playing) => !playing)} aria-label={isPlaying ? 'Pause setup tour' : 'Play setup tour'}>{isPlaying ? 'PAUSE' : 'PLAY'}</button>
      </div>
      <div className="setup-progress" aria-label={`${progress} of 5 setup steps`}>
        {Array.from({ length: 5 }, (_, index) => (
          <i className={index < progress ? 'complete' : ''} key={index} />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          className="setup-step-view"
          key={step}
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: reduceMotion ? 0.12 : 0.25 }}
        >
          {step === 0 && (
            <>
              <div className="setup-step-title"><UserRound size={13} /> Create your card</div>
              <div className="setup-profile">
                <span className="setup-avatar">AM</span>
                <div><b>Anna Mehta</b><small>Founder · Brightleaf Studio</small></div>
                <Check size={13} />
              </div>
              <div className="setup-field"><span>YOUR PHOTO + LOGO</span><b>Brightleaf Studio <Check size={11} /></b></div>
              <div className="setup-field"><span>ROLE & CONTACT DETAILS</span><b>Ready to preview <Check size={11} /></b></div>
              <div className="setup-next">Preview your card <span>→</span></div>
            </>
          )}

          {step === 1 && (
            <>
              <div className="setup-step-title"><QrCode size={13} /> Your QR code is ready</div>
              <div className="setup-qr-card"><QrCode size={92} strokeWidth={1.4} /><span>ANNA’S DOOT CARD</span></div>
              <div className="setup-status"><i /> Ready to share · Works offline</div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="setup-step-title"><Wallet size={13} /> Add your home-screen widget</div>
              <div className="setup-home-screen">
                <div className="setup-widget"><QrCode size={34} /><span>YOUR DOOT QR</span><small>One glance away</small></div>
                <div className="setup-apps"><i /><i /><i /><i /></div>
              </div>
              <small className="setup-caption">Share your card without opening the app.</small>
            </>
          )}

          {step === 3 && (
            <>
              <div className="setup-step-title"><MapPin size={13} /> Remember where you meet</div>
              <div className="setup-map">
                <span className="setup-map-pin"><MapPin size={16} /></span>
                <span className="setup-map-label">Bengaluru · Indiranagar</span>
              </div>
              <div className="setup-privacy"><ShieldCheck size={13} /><span><b>Only area and city are kept.</b><small>This is optional. You’re in control.</small></span><i className="setup-toggle"><b /></i></div>
            </>
          )}

          {step === 4 && (
            <>
              <div className="setup-step-title"><Sparkles size={13} /> Choose a plan</div>
              <div className="setup-plans">
                <div><b>Free</b><small>Start simple</small></div>
                <div><b>Basic</b><small>Grow your circle</small></div>
                <div className="setup-pro"><b>Pro <Sparkles size={9} /></b><small>1 week free</small></div>
              </div>
              <div className="setup-pro-note">Unlimited AI Notetaker + enrichment</div>
            </>
          )}

          {step === 5 && (
            <div className="setup-complete">
              <div className="setup-confetti" aria-hidden="true"><i /><i /><i /><i /><i /></div>
              <span className="setup-complete-icon"><Check size={25} /></span>
              <b>Woohoo!</b>
              <small>Your card is ready to go.</small>
              <span className="setup-complete-tag">MEET ONCE. STAY REMEMBERED.</span>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
