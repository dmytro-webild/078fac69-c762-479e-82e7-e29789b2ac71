import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { DM_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'AquaFlow Plumbing - Reliable Local Plumbers',
  description: 'AquaFlow Plumbing provides expert and reliable plumbing services including leak repair, drain cleaning, water heater services, and 24/7 emergency support. Contact us for a free estimate!',
  keywords: ["plumber, plumbing, leak repair, drain cleaning, water heater, emergency plumbing, local plumber, residential plumbing, commercial plumbing"],
  openGraph: {
    "title": "AquaFlow Plumbing - Reliable Local Plumbers",
    "description": "AquaFlow Plumbing provides expert and reliable plumbing services including leak repair, drain cleaning, water heater services, and 24/7 emergency support. Contact us for a free estimate!",
    "url": "https://www.aquaflowplumbing.com",
    "siteName": "AquaFlow Plumbing",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/male-plumber-working-fix-problems-client-s-house_23-2150990729.jpg",
        "alt": "Professional plumber working on pipes"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "AquaFlow Plumbing - Reliable Local Plumbers",
    "description": "AquaFlow Plumbing provides expert and reliable plumbing services including leak repair, drain cleaning, water heater services, and 24/7 emergency support. Contact us for a free estimate!",
    "images": [
      "http://img.b2bpic.net/free-photo/male-plumber-working-fix-problems-client-s-house_23-2150990729.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${dmSans.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
