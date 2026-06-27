import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Om Gupta Portfolio",
  description: "A warm bento-style portfolio for Om Gupta.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
