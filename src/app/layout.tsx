import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: { default: 'NerveOS', template: '%s — NerveOS' },
  description: 'The operating system for field service businesses. CRM, scheduling, AI inbox, and analytics in one place.',
  keywords: ['CRM', 'field service', 'solar', 'scheduling', 'business operations'],
  authors: [{ name: 'NerveOS' }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
