import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Monster Energy Flavor Generator",
  description: "Generate unique Monster Energy drink flavors with our random flavor combination engine",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-grid">{children}</body>
    </html>
  );
}
