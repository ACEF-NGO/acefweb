import type { Metadata } from "next";
import { Public_Sans, Noto_Sans } from "next/font/google";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { CookieConsent } from "@/components/layout/CookieConsent";
import "./globals.css";

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  display: "swap",
});

const notoSans = Noto_Sans({
  variable: "--font-noto-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ACEF - Africa Climate and Environment Foundation",
  description: "Empowering grassroots youth and women for sustainable development across Africa.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap" />
      </head>
      <body
        className={`${publicSans.variable} ${notoSans.variable} antialiased font-body`}
        suppressHydrationWarning
      >
        <ThemeProvider>
          {children}
          <CookieConsent />
        </ThemeProvider>
      </body>
    </html>
  );
}
