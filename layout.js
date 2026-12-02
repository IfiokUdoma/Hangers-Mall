import './globals.css';
export const metadata = {
  title: 'Hangers Mall | One Destination. Everything Hangers.',
  description: 'Shop beauty, fashion and everyday essentials. Book salon and spa experiences at Hangers Mall, Uyo.',
  keywords: ['Hangers Mall Uyo','salon in Uyo','spa in Uyo','wig shop in Uyo','cosmetics in Uyo','supermarket Uyo'],
  openGraph: { title: 'Hangers Mall', description: 'One Destination. Everything Hangers.', type: 'website' }
};
export default function RootLayout({ children }) { return <html lang="en"><body>{children}</body></html>; }
