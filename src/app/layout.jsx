import { Geist } from 'next/font/google';
import './globals.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans' });

export const metadata = {
  title: 'Herbal Propolis Murni Alami',
  description: 'Solusi kesehatan terbaik untuk menjaga daya tahan tubuh di usia emas.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={geist.variable}>
      <body>{children}</body>
    </html>
  );
}
