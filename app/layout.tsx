
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Genius Medical | Medical Equipment & Healthcare Supplies",
  description:
    "Genius Medical provides medical equipment and healthcare supplies in Saudi Arabia.",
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
