import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Rainbow Connect',
  description: 'Find LGBTQ+-affirming businesses, healthcare, events, and community resources in Seattle.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
