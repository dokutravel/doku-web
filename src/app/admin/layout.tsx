import type { Metadata, Viewport } from 'next';

import '../globals.css';

import { adminCopy } from '@/i18n/admin-es';
import { manrope } from '@/lib/fonts';

export const metadata: Metadata = {
  title: adminCopy.title,
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: '#faf8f2' };

export default function AdminLayout({ children }: LayoutProps<'/admin'>) {
  return (
    <html lang="es" className={`${manrope.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
