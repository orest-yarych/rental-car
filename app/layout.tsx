import type { Metadata } from 'next';
import { Inter, Manrope } from 'next/font/google';
import 'modern-normalize/modern-normalize.css';
import './globals.css';
import Header from '../components/Header/Header';
import { TanStackProvider } from '@/components/TanStackProvider/TanStackProvider';
import { Toaster } from 'react-hot-toast';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'RentalCar | Find Your Perfect Rental Car',
  description:
    'Find your perfect rental car with RentalCar. Explore our catalog of reliable and budget-friendly vehicles for any journey.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <body>
        <TanStackProvider>
          <Header />
          <main>{children}</main>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 6000,
            }}
          />
        </TanStackProvider>
      </body>
    </html>
  );
}
