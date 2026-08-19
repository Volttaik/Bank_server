import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'Digital Bank Terminal',
  description: 'Live banking system terminal with transaction logs and dynamic data.',
  openGraph: {
    title: 'Digital Bank Terminal',
    description: 'Live banking system terminal with transaction logs and dynamic data.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Digital Bank Terminal',
    description: 'Live banking system terminal with transaction logs and dynamic data.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
