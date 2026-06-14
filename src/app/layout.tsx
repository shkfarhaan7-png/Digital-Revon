import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DigitalRevon - Boost Your Real Estate Success",
  description: "DigitalRevon - Premium Real Estate Marketing Agency. Generate quality leads, boost sales, and grow your real estate business with expert digital marketing solutions.",
  keywords: "real estate marketing, lead generation, digital marketing, Meta ads, Google ads, SEO, social media marketing",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Poppins:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}