import {
  ArrowUpRight,
  Bell,
  CalendarDays,
  Check,
  CheckCheck,
  Clock3,
  Contact,
  Gift,
  MessageCircle,
  Mic,
  Network,
  QrCode,
  Send,
  Sparkles,
  Users,
} from 'lucide-react';

const demos = [
  {
    icon: Contact,
    title: 'Contacts',
    subtitle: 'A memory, not a phone book.',
    rows: [
      ['RD', 'Robert Dsouza', 'Director · Harbor Foods', 'LEAD'],
      ['PN', 'Priya Nair', 'Product · Kitebridge', 'EXPO'],
    ],
    note: 'Met at Bengaluru Expo · Prefers mornings',
  },
  {
    icon: Network,
    title: 'Export & CRM',
    subtitle: 'Your contacts, where your team works.',
    rows: [
      ['H', 'HubSpot', '12 contacts selected', 'READY'],
      ['P', 'Pipedrive', 'Connected securely', 'SYNC'],
      ['Z', 'Zoho CRM', 'Choose contacts to send', 'EXPORT'],
    ],
    note: 'You choose who goes and where.',
  },
  {
    icon: CheckCheck,
    title: 'Commitments',
    subtitle: 'Every promise, kept in sight.',
    rows: [
      ['✓', 'Send the quotation', 'Robert · Due Friday', 'KEPT'],
      ['PN', 'Share the brochure', 'Priya · Due today', 'DUE'],
      ['RD', 'Send the product list', 'Robert owes you', 'TOMORROW'],
    ],
    note: 'Your promises and theirs, together.',
  },
  {
    icon: CalendarDays,
    title: 'Meetings',
    subtitle: 'Online or in person, booked in seconds.',
    rows: [
      ['PN', 'Product demo', 'Today · 4 PM · Google Meet', 'JOIN'],
      ['RD', 'Coffee with Robert', 'Sat · 10 AM · Cafe Mosaic', 'MAP'],
    ],
    note: 'Invites sent · Reminder set',
  },
  {
    icon: MessageCircle,
    title: 'Messages',
    subtitle: 'The first hello, already written.',
    rows: [
      ['PN', 'Welcome note for Priya', 'Lovely meeting you at the expo.', 'DRAFT'],
    ],
    note: 'Friendly · Formal · Short',
  },
  {
    icon: Gift,
    title: 'Celebrations',
    subtitle: 'Never miss their big day.',
    rows: [
      ['MJ', 'Maria Joseph', 'Birthday · Today', 'WISH'],
      ['RD', 'Robert Dsouza', 'Anniversary · Friday', 'SOON'],
      ['PN', 'Priya Nair', 'Birthday · Sunday', 'UP NEXT'],
    ],
    note: 'A thoughtful wish, ready when you are.',
  },
  {
    icon: CalendarDays,
    title: 'My meetings',
    subtitle: 'Your day, answered.',
    rows: [
      ['PN', 'Product demo with Priya', 'Today · 4 PM · Google Meet', 'JOIN'],
      ['AM', 'Intro with Arjun', 'Friday · 11 AM', 'UP NEXT'],
    ],
    note: 'All times shown in your timezone.',
  },
  {
    icon: CalendarDays,
    title: 'Schedule a meeting',
    subtitle: '“Set up a meet with Arjun.”',
    rows: [
      ['AM', 'Friday, 27 November', '11:00 AM · 30 minutes', 'EDIT'],
      ['✓', 'Google Meet', 'Invite ready to send', 'READY'],
    ],
    note: 'Online or in person · Your choice',
  },
  {
    icon: Bell,
    title: 'Reminders',
    subtitle: '“Remind me” is enough.',
    rows: [
      ['RD', 'Send Robert the quote', 'Friday · 10 AM · WhatsApp', 'PLAN'],
      ['PN', 'Share the brochure', 'Today · 5 PM', 'DUE'],
    ],
    note: 'Review the reminder before it is added.',
  },
  {
    icon: Check,
    title: 'Promises',
    subtitle: 'What do I owe them?',
    rows: [
      ['PN', 'Share the product brochure', 'You owe Priya · Today', 'OPEN'],
      ['RD', 'Send product list', 'Robert owes you · Tomorrow', 'OPEN'],
    ],
    note: 'Ask, add a promise, or mark it kept.',
  },
  {
    icon: Send,
    title: 'Write messages',
    subtitle: 'The words, ready to send.',
    rows: [
      ['AM', 'Follow-up for Arjun', 'Shall we find 20 minutes this week?', 'DRAFT'],
    ],
    note: 'Opens in your WhatsApp or email. You send.',
  },
  {
    icon: Sparkles,
    title: 'Birthday wishes',
    subtitle: 'Warm wishes, in seconds.',
    rows: [
      ['MJ', 'Maria turns 29 today', '“May this year bring big wins…”', 'SWEET'],
    ],
    note: 'Pick a tone, make it yours, then send.',
  },
  {
    icon: Clock3,
    title: 'Reconnect & recall',
    subtitle: 'What did we talk about?',
    rows: [
      ['NT', 'Nina Thomas', 'Last in touch · 48 days ago', 'RECALL'],
      ['DR', 'David Roy', 'Last in touch · 61 days ago', 'RECALL'],
    ],
    note: 'Past meetings and notes, ready to revisit.',
  },
];

export default function ExplorerScreen({ featureIndex }: { featureIndex: number }) {
  const demo = demos[featureIndex] ?? demos[0];
  const Icon = demo.icon;

  return (
    <div className="explorer-phone-screen">
      <div className="explorer-phone-heading">
        <span className="explorer-phone-icon"><Icon size={14} /></span>
        <div><b>{demo.title}</b><small>{demo.subtitle}</small></div>
        <span className="explorer-phone-live"><i /> LIVE</span>
      </div>
      <div className="explorer-phone-rows">
        {demo.rows.map(([initials, title, detail, status]) => (
          <div className="explorer-phone-row" key={`${title}-${detail}`}>
            <span className="explorer-phone-avatar">{initials}</span>
            <span className="explorer-phone-row-copy"><b>{title}</b><small>{detail}</small></span>
            <span className="explorer-phone-status">{status}</span>
          </div>
        ))}
      </div>
      {featureIndex === 3 || featureIndex === 6 ? (
        <div className="explorer-phone-calendar"><CalendarDays size={14} /><span>4:00 PM</span><i /><span>5:30 PM</span></div>
      ) : null}
      {featureIndex === 4 || featureIndex === 10 || featureIndex === 11 ? (
        <div className="explorer-phone-message"><span>{featureIndex === 11 ? 'A little birthday magic ✨' : 'Hi Priya, lovely meeting you at the expo. Let’s stay in touch! — Anna'}</span><Send size={12} /></div>
      ) : null}
      {featureIndex === 1 ? <div className="explorer-phone-footer"><Users size={12} /> 12 contacts · Ready to export</div> : null}
      {featureIndex === 5 || featureIndex === 11 ? <div className="explorer-phone-footer"><Gift size={12} /> Wish ready · You press send</div> : null}
      {featureIndex === 8 || featureIndex === 9 ? <div className="explorer-phone-footer"><CheckCheck size={12} /> Review first · You stay in control</div> : null}
      {featureIndex === 0 || featureIndex === 2 || featureIndex === 12 ? <div className="explorer-phone-footer"><Mic size={12} /> {demo.note}</div> : null}
      <div className="explorer-phone-bottom"><span><Check size={11} /> {demo.note}</span><ArrowUpRight size={13} /></div>
      <div className="explorer-phone-pagination">{String(featureIndex + 1).padStart(2, '0')} <i /> 13</div>
      <QrCode className="explorer-phone-qr-mark" size={14} />
    </div>
  );
}
