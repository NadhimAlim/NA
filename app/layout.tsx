import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NA Digital — Software & Brand Studio',
  description: 'Partner digital untuk website, aplikasi, desain grafis, dan otomasi AI. Dibangun untuk pertumbuhan bisnis Anda.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
