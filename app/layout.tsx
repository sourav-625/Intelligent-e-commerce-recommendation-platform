import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShopHub",
  description: "AI-Driven Smart E-Commerce Recommendation Platform",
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
