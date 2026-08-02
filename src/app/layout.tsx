import type { Metadata } from 'next';
import './globals.css';
import ReactQueryProvider from '../providers/ReactQueryProvider';

import { Toaster } from 'sonner';

export const metadata: Metadata = {
  title: 'Social App',
  description: 'Social app with auth and main route groups',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body suppressHydrationWarning>
        <ReactQueryProvider>
          {children}
        </ReactQueryProvider>
        <Toaster />
      </body>
    </html>
  );
}
