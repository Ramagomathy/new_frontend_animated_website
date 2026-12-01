import { Send, Sparkles } from 'lucide-react';

export default function AIScreen() {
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

        <span className="ai-live">● READY</span>
      </div>

      <div className="ai-question">
        Who wanted a demo at the expo?
      </div>

      <div className="ai-answer">
        <span className="ai-match">1 MATCH FOUND</span>

        <div className="ai-person">
          <div className="avatar">RD</div>

          <div>
            <b>Robert Dsouza</b>
            <small>Harbor Foods · Partnerships</small>
          </div>

          <span className="match-score">98%</span>
        </div>

        <p>
          Met at the Bengaluru Expo. He asked for a product demo
          and prefers morning meetings.
        </p>

        <div className="ai-actions">
          <span>View profile</span>
          <span>Plan follow-up ↗</span>
        </div>
      </div>

      <div className="ai-input">
        Ask about a person, meeting or promise…
        <Send size={14} />
      </div>
    </>
  );
}