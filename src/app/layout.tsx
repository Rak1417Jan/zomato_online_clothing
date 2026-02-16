import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FashionFlow Demo",
  description: "Hyperlocal Fashion Discovery & Fulfillment Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
