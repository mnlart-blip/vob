import Navbar from '@/components/Navbar';
import type { Metadata } from 'next';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import CuratorAgent from '@/components/curatorAgent';

export const metadata: Metadata = {
  title: 'vob. — Value of Brush',
  description: 'Curated Fine Arts Marketplace in Algiers, Algeria',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-[#090807]">
      <body className="bg-[#090807] text-amber-50/90 antialiased min-h-screen">
        <LanguageProvider>
          <Navbar />
          {children}
          <CuratorAgent />
        </LanguageProvider>
      </body>
    </html>
  );
}