import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from './ThemeProvider';

export const metadata: Metadata = {
  metadataBase: new URL('https://ambiancemakers.in'),
  title: 'Ambiance Makers | Best Interior Designer in Bhopal, Indore',
  description: 'Looking for the best interior designer near me? Ambiance Makers provides premium interior design services in Bhopal, Indore, and surrounding areas. We transform your home and office spaces into beautiful places.',
  keywords: 'Ambiance Makers, AmbianceMakers, interior designer in Bhopal, interior designer near me, best interior designer in Indore, home interior design Bhopal, office interior design, premium interior decorators, modular kitchen Bhopal',
  openGraph: {

    title: 'Ambiance Makers - Premium Interior Design',
    description: 'Transform your space with premium interior design services',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
