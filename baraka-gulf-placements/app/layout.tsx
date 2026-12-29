import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Baraka Gulf Placements | Overseas Employment Guidance', description: 'Explore overseas employment opportunities and learn about a careful, transparent application process.' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
