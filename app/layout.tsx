import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Doot — Meet once. Stay remembered.',
  description: 'Your digital business card and relationship memory. Share in a tap, capture every contact, and keep every promise.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
