import React from 'react';
import type { Metadata, Viewport } from 'next';
import './globals.css';
import { AuthProvider } from '@/contexts/AuthContext';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'অভিযোগ | জনগণের কণ্ঠস্বর',
  description: 'চাঁদাবাজি, দুর্নীতি, জমি দখল, হয়রানি - যেকোনো সামাজিক অনিয়ম রিপোর্ট করার নিরাপদ প্ল্যাটফর্ম।',
  icons: {
    icon: [
      { url: '/logo.png', type: 'image/png' }
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn">
      <body>
        <AuthProvider>{children}</AuthProvider>

       </body>
    </html>
  );
}
