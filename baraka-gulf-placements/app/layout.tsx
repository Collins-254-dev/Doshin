import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
export const metadata: Metadata = {
 title: 'Baraka Gulf Placements | Overseas Employment Guidance',
 description: 'Explore overseas employment opportunities and learn about a careful, transparent application process.',
 icons: { icon: '/icon.svg' },
};
export default function RootLayout({ children }: { children: ReactNode }) {
 return <html lang="en"><body>{children}</body></html>;
}
