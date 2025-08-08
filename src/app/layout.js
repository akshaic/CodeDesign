// src/app/layout.js

// 1. Import both fonts from next/font/google
import { Kumbh_Sans, Nunito_Sans } from 'next/font/google';
import '../../styles/globals.css';

// 2. Configure Kumbh Sans as the main font
const kumbhSans = Kumbh_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-kumbh-sans', // Create a CSS variable for the main font
});

// 3. Configure Nunito Sans as a secondary font, only for its variable
const nunitoSans = Nunito_Sans({
  subsets: ['latin'],
  display: 'swap',
  weight: ['600', '700'],
  variable: '--font-nunito-sans', // Create a CSS variable for the button font
});

export const metadata = {
  title: 'Code Export Demo',
  description: 'A Next.js component that matches the Figma design.',
};

// 4. Apply both font variables to the HTML tag so they are available globally
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${kumbhSans.variable} ${nunitoSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}