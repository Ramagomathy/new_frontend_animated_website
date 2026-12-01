
import {
  AudioLines,
  Bell,
  Contact,
  QrCode,
  ScanLine,
  Sparkles,
} from 'lucide-react';

export type Feature = {
  id: string;
  eyebrow: string;
  title: string;
  copy: string;
  icon: typeof Contact;
  screen: string;
};

export const features: Feature[] = [
  {
    id: 'card',
    eyebrow: 'YOUR IDENTITY',
    title: 'A card that feels like you.',
    copy: 'Your photo, company logo, cover and every way to reach you — together on one beautiful, always-current card.',
    icon: Contact,
    screen: 'Digital card',
  },
  {
    id: 'share',
    eyebrow: 'ONE TAP AWAY',
    title: 'Make the introduction effortless.',
    copy: 'Share by QR, link, WhatsApp, NFC, wallet or home-screen widget. The other person does not need the app.',
    icon: QrCode,
    screen: 'Share your card',
  },
  {
    id: 'scan',
    eyebrow: 'CAPTURE THE MOMENT',
    title: 'Paper in. Contact remembered.',
    copy: 'Scan a paper business card or Doot QR, review the details, then save the person with the context of where you met.',
    icon: ScanLine,
    screen: 'Smart scanner',
  },
  {
    id: 'notes',
    eyebrow: 'REMEMBER THE DETAILS',
    title: 'Talk. Doot takes the notes.',
    copy: 'With everyone’s permission, turn a conversation into a summary, transcript and the promises each side made.',
    icon: AudioLines,
    screen: 'AI Notetaker',
  },
  {
    id: 'follow',
    eyebrow: 'CLOSE THE LOOP',
    title: 'The right nudge, at the right time.',
    copy: 'Plan follow-ups, see who has gone quiet, and reach out with a thoughtful message when it matters.',
    icon: Bell,
    screen: 'Follow-up list',
  },
  {
    id: 'ai',
    eyebrow: 'YOUR RELATIONSHIP MEMORY',
    title: 'Ask your network anything.',
    copy: 'Find the person behind a detail, recall a meeting or ask what you promised. Doot searches your own saved context.',
    icon: Sparkles,
    screen: 'Ask Doot AI',
  },
];

export type ExplorerFeature = {
  name: string;
  group: string;
  detail: string;
};

export const explorerFeatures: ExplorerFeature[] = [
  {
    name: 'Contacts',
    group: 'CAPTURE',
    detail: 'A living contact profile with where you met, notes, voice notes, tags and the next step.',
  },
  {
    name: 'Export & CRM',
    group: 'CAPTURE',
    detail: 'Choose contacts and send them to HubSpot, Pipedrive, Zoho, GoHighLevel, Zapier or CSV.',
  },
  {
    name: 'Commitments',
    group: 'REMEMBER',
    detail: 'See what you owe and what they owe, with due dates, reminders and proof.',
  },
  {
    name: 'Meetings',
    group: 'FOLLOW THROUGH',
    detail: 'Create Google Meet invitations or plan in-person meetings with a place and reminder.',
  },
  {
    name: 'Messages',
    group: 'FOLLOW THROUGH',
    detail: 'Draft welcome, follow-up and thank-you messages in a friendly, formal or short tone.',
  },
  {
    name: 'Celebrations',
    group: 'FOLLOW THROUGH',
    detail: 'Keep birthdays and anniversaries in view, with a wish ready in the mood you choose.',
  },
  {
    name: 'My meetings',
    group: 'ASK AI',
    detail: 'Ask about today, tomorrow or one person and see the meeting in your timezone.',
  },
  {
    name: 'Schedule a meeting',
    group: 'ASK AI',
    detail: 'Choose online or in-person, date, time and length from a short conversational form.',
  },
  {
    name: 'Reminders',
    group: 'ASK AI',
    detail: 'Say what you need to remember, review the proposed reminder and approve it.',
  },
  {
    name: 'Promises',
    group: 'ASK AI',
    detail: 'Ask what is owed, write a new promise down or mark a completed promise as kept.',
  },
  {
    name: 'Write messages',
    group: 'ASK AI',
    detail: 'Rewrite a personal message, change its tone or language, then send it yourself.',
  },
  {
    name: 'Birthday wishes',
    group: 'ASK AI',
    detail: 'Find who is celebrating and create a sweet, friendly, formal, short or funny wish.',
  },
  {
    name: 'Reconnect & recall',
    group: 'ASK AI',
    detail: 'Recall past meetings and surface people you have not spoken to in a while.',
  },
];
