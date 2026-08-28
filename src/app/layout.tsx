import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SessionProvider from "@/components/SessionProvider";
import ToasterProvider from "@/components/ToasterProvider";
import { ReticleDev } from "./reticle-dev";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SocialSync - AI-Powered Social Media Management",
  description: "Create, schedule, and publish content across all your social media platforms with AI-powered optimization and analytics.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
      </head>
        <body className="min-h-full">
          <SessionProvider>{children}</SessionProvider>
          <ToasterProvider />
          {process.env.NODE_ENV === 'development' ? <ReticleDev /> : null}
        </body>
    </html>
  );
}
