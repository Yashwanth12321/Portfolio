import { Analytics } from "@vercel/analytics/react";
import type { Metadata } from "next";
import { Quantico } from "next/font/google";
import type { ReactNode } from "react";

import { NavDock } from "@/components/layout/NavDock";

import "./globals.css";

const quantico = Quantico({
  weight: "400",
  style: "normal",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Yashwanth Napa's portfolio",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${quantico.className} antialiased`}>
        <div className="fixed bottom-10 left-0 w-full z-50">
          <NavDock />
        </div>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
