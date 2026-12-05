import { Fraunces, IBM_Plex_Sans } from 'next/font/google';
import './globals.css';
import { company } from '@/lib/site';

const display = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-display',
});

const body = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-body',
});

export const metadata = {
  title: `${company.name} | Petrochemical and industrial chemical trading`,
  description:
    'Brim Petro Chemical supplies base oils, solvents, polymers, glycols and industrial chemicals to manufacturers, with specification-led sourcing, full documentation and managed logistics.',
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#0f3b44' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
