import type { Metadata } from 'next';
import { Playfair_Display, Lora, IBM_Plex_Mono } from 'next/font/google';
import { ThemeProvider } from '@/components/ThemeProvider';
import { DemoBadge } from '@/components/layout/DemoBadge';
import { GuidedTour } from '@/components/GuidedTour';
import './globals.css';

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  display: 'swap',
});

const lora = Lora({
  variable: '--font-lora',
  subsets: ['latin'],
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: '--font-ibm-plex-mono',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'The Sharp Edge Barbershop',
  description: 'Premium cuts, classic shaves. Book online today.',
  openGraph: {
    title: 'The Sharp Edge Barbershop',
    description: 'Premium cuts, classic shaves. Book online today.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${lora.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col antialiased">
        <ThemeProvider>
          <DemoBadge />
          {children}
          <GuidedTour />
        </ThemeProvider>
      </body>
    </html>
  );
}
