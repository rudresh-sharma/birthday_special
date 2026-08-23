import type { Metadata } from 'next';
import { Fredoka, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const displayFont = Fredoka({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
});

const bodyFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-body',
});

export const metadata: Metadata = {
  title: 'Happy Birthday ShriLaxmi! 🎂✨ (26 August)',
  description: 'A special, cheerful, and interactive birthday celebration for ShriLaxmi from Rudresh with games, fun messages, and celebrations!',
  openGraph: {
    title: 'Happy Birthday ShriLaxmi! 🎂✨',
    description: 'A special birthday celebration for ShriLaxmi on 26 August!',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body className="font-sans antialiased bg-slate-950 text-slate-800 min-h-screen overflow-x-hidden selection:bg-pink-300 selection:text-pink-900" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

