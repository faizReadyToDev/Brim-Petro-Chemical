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

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#0a0a0a' };

// Applies the saved theme before the page paints, so there is no flash.
const themeScript = `try{var t=localStorage.getItem('brim-theme');document.documentElement.dataset.theme=t==='light'?'light':'dark'}catch(e){document.documentElement.dataset.theme='dark'}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${body.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
