import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'Bank Server',
  description: 'Live banking system terminal with transaction logs and dynamic data.',
  metadataBase: new URL('https://bank-server-orcin.vercel.app'),
  openGraph: {
    title: 'Bank Server',
    description: 'Live banking system terminal with transaction logs and dynamic data.',
    url: 'https://bank-server-orcin.vercel.app',
    images: [
      {
        url: 'https://bank-server-orcin.vercel.app/assets/og-image.png',
        alt: 'Bank Server',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bank Server',
    description: 'Live banking system terminal with transaction logs and dynamic data.',
    images: ['https://bank-server-orcin.vercel.app/assets/og-image.png'],
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
