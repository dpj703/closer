import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Closer — A little closer, every day.",
  description:
    "A space for friends to connect, check in, and show up for one another.",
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
