import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { cookies } from "next/headers";

import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { AnalyticsTrackers } from "@/components/analytics/AnalyticsTrackers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MyWayTur",
  description: "Landing page de turismo com conversão via WhatsApp.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const locale = cookieStore.get("NEXT_LOCALE")?.value;
  const lang = locale === "en" ? "en" : "pt-BR";

  return (
    <html lang={lang}>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <GoogleAnalytics />
        <AnalyticsTrackers />
        <p>teste</p>
        {children}
      </body>
    </html>
  );
}
