
import {
  CalendarDays,
  Mic,
  QrCode,
  Send,
  Sparkles,
} from 'lucide-react';

export const journey = [
  {
    time: '09:00',
    title: 'A warm start',
    desc: 'A birthday reminder brings Maria to mind.',
    icon: Sparkles,
    tag: 'CELEBRATE',
  },
  {
    time: '11:00',
    title: 'Meet & capture',
    desc: 'Share your QR and scan five paper cards.',
    icon: QrCode,
    tag: 'CONNECT',
  },
  {
    time: '13:00',
    title: 'Lunch, remembered',
    desc: 'A conversation becomes notes and promises.',
    icon: Mic,
    tag: 'REMEMBER',
  },
  {
    time: '16:00',
    title: 'Demo, on time',
    desc: 'Your meeting and context are one tap away.',
    icon: CalendarDays,
    tag: 'FOLLOW THROUGH',
  },
  {
    time: '19:00',
    title: 'Close the loop',
    desc: 'Ask AI drafts the follow-ups. You press send.',
    icon: Send,
    tag: 'RECONNECT',
  },
];
