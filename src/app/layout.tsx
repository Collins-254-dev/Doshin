import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "MarketHub Global | Discover. Buy. Sell.",
    template: "%s | MarketHub Global"
  },
  description:
    "Discover physical products and digital downloads from independent sellers around the world.",
  applicationName: "MarketHub Global"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}