import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Passion Kimchi | Authentic Traditional Korean Taste",
  description: "Handcrafted kimchi made with 100% organic ingredients. Experience authentic flavors passed down through three generations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
