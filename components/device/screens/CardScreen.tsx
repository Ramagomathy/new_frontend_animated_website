import { Bell, Contact, MoreHorizontal, QrCode } from 'lucide-react';

export default function CardScreen() {
  return (
    <>
      <div className="screen-greeting">
        <span>Good morning, Anna</span>
        <MoreHorizontal size={16} />
      </div>

      <div className="mini-profile">
        <div className="avatar avatar-large">AM</div>
        <div>
          <b>Anna Mathew</b>
          <small>Founder · Brightleaf Studio</small>
        </div>
        <span className="verified">✓</span>
      </div>

      <div className="mini-card">
        <div className="mini-card-glow" />
        <span className="mini-brand">BRIGHTLEAF <i>✳</i></span>
        <div className="mini-card-name">
          Make good<br />things happen.
        </div>
        <div className="mini-card-bottom">
          <span>anna@brightleaf.studio</span>
          <span>↗</span>
        </div>
      </div>

      <div className="screen-actions">
        <span><QrCode /> Share card</span>
        <span><Contact /> My contacts</span>
      </div>

      <div className="screen-note">
        <span className="note-icon"><Bell size={13} /></span>
        <div>
          <b>Robert saved your card</b>
          <small>Just now · New connection</small>
        </div>
        <span className="note-dot" />
      </div>
    </>
  );
}