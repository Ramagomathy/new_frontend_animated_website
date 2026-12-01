import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Send, Sparkles } from 'lucide-react';

const memories = [
  {
    question: 'Who wanted a demo at the expo?',
    initials: 'RD',
    name: 'Robert Dsouza',
    role: 'Harbor Foods · Partnerships',
    detail: 'Met at the Bengaluru Expo. He asked for a product demo and prefers morning meetings.',
  },
  {
    question: 'When is my next meeting?',
    initials: 'PN',
    name: 'Priya Nair',
    role: 'Kitebridge · Product',
    detail: 'Your Google Meet is tomorrow at 11:00 AM. You planned to share the product brochure.',
  },
  {
    question: 'What did I promise to send?',
    initials: 'RD',
    name: 'Robert Dsouza',
    role: 'Harbor Foods · Partnerships',
    detail: 'You promised to send the proposal by Friday. Robert will share the product list tomorrow.',
  },
  {
    question: 'Who should I reconnect with?',
    initials: 'NT',
    name: 'Nina Thomas',
    role: 'Independent consultant',
    detail: 'You met at Design Circle 48 days ago. Nina was interested in exploring a partnership.',
  },
];

export default function AIScreen() {
  const [activeMemory, setActiveMemory] = useState(0);
  const [typedQuestion, setTypedQuestion] = useState('');
  const [typedMemory, setTypedMemory] = useState(0);
  const [answeredMemory, setAnsweredMemory] = useState(-1);
  const reduceMotion = useReducedMotion();
  const memory = memories[activeMemory];
  const visibleQuestion = typedMemory === activeMemory ? typedQuestion : '';
  const answerVisible = answeredMemory === activeMemory;

  useEffect(() => {
    let characters = 0;
    let typeTimer: number | undefined;
    let answerTimer: number | undefined;
    let nextTimer: number | undefined;

    setTypedQuestion('');
    setTypedMemory(activeMemory);

    const revealAnswerAndContinue = () => {
      answerTimer = window.setTimeout(() => setAnsweredMemory(activeMemory), 450);
      nextTimer = window.setTimeout(() => {
        setActiveMemory((current) => (current + 1) % memories.length);
      }, 6500);
    };

    if (reduceMotion) {
      setTypedQuestion(memory.question);
      revealAnswerAndContinue();
    } else {
      typeTimer = window.setInterval(() => {
        characters += 1;
        setTypedQuestion(memory.question.slice(0, characters));

        if (characters >= memory.question.length) {
          if (typeTimer !== undefined) window.clearInterval(typeTimer);
          revealAnswerAndContinue();
        }
      }, 34);
    }

    return () => {
      if (typeTimer !== undefined) window.clearInterval(typeTimer);
      if (answerTimer !== undefined) window.clearTimeout(answerTimer);
      if (nextTimer !== undefined) window.clearTimeout(nextTimer);
    };
  }, [activeMemory, memory.question, reduceMotion]);

  return (
    <>
      <div className="ai-screen-head">
        <span className="ai-spark">
          <Sparkles size={16} />
        </span>
        <div>
          <b>Ask Doot</b>
          <small>Your network, understood.</small>
        </div>
        <span className="ai-live">MEMORY {String(activeMemory + 1).padStart(2, '0')} / 04</span>
      </div>

      <div className="ai-conversation">
        <div className="ai-question-column">
          <span className="ai-section-label">YOUR QUESTION</span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={memory.question}
              className="ai-question"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: reduceMotion ? 0.12 : 0.3 }}
            >
              <span>{visibleQuestion}</span>
              {!answerVisible && <i className="ai-cursor" aria-hidden="true" />}
            </motion.div>
          </AnimatePresence>
          <span className="ai-context-note">{answerVisible ? 'Answer from your saved connections' : 'Searching your saved connections…'}</span>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {answerVisible ? (
            <motion.div
              key={memory.name + memory.question}
              className="ai-answer"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: reduceMotion ? 0.12 : 0.3 }}
            >
              <span className="ai-match">1 MATCH FOUND</span>
              <div className="ai-person">
                <div className="avatar">{memory.initials}</div>
                <div>
                  <b>{memory.name}</b>
                  <small>{memory.role}</small>
                </div>
                <span className="match-score">98%</span>
              </div>
              <p>{memory.detail}</p>
              <div className="ai-actions">
                <span>View profile</span>
                <span>Plan follow-up ↗</span>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="thinking"
              className="ai-answer ai-thinking"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0.12 : 0.2 }}
            >
              <span className="thinking-dots"><i /><i /><i /></span>
              <span>Finding the right connection…</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="ai-input">
        Ask about a person, meeting or promise…
        <Send size={14} />
      </div>
    </>
  );
}
