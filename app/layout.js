import './globals.css';
import { Inter } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  metadataBase: new URL('https://bluebrickrealty.in'),
  title: {
    default: 'Blue Brick Realty | Luxury Farmhouses in Noida Sector 135',
    template: '%s | Blue Brick Realty',
  },
  description:
    'Buy luxury farmhouses in Noida Sector 135 starting ₹90 Lakhs. Private pool, lush lawn, party space & high rental income. Call: 8448584471',
  keywords: [
    'Farmhouse in Noida Sector 135',
    'Luxury Farmhouse Noida',
    'Farmhouse Investment Noida',
    'Farmhouse with pool Noida',
    'Buy farmhouse Noida',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://bluebrickrealty.in',
    siteName: 'Blue Brick Realty',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blue Brick Realty | Luxury Farmhouses Noida',
    description: 'Luxury Farmhouses in Noida Sector 135 starting ₹90L+',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}