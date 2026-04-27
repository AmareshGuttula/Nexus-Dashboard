/**
 * NEXUS Dashboard — Root Layout
 * Sets up Inter font, global metadata, and dark theme body.
 */

import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "NEXUS Dashboard — Premium SaaS Analytics",
  description:
    "A modern, minimal SaaS dashboard featuring live weather, crypto prices, top news, user profiles, and system status — built with Next.js 14, Tailwind CSS, and Framer Motion.",
  keywords: ["dashboard", "saas", "nextjs", "analytics", "nexus"],
  authors: [{ name: "Amaresh Guttula" }],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} h-full antialiased`}>
      <body suppressHydrationWarning className="min-h-full flex flex-col bg-black text-white font-sans selection:bg-[#00ffd520] selection:text-[#00ffd5]">
        {children}
      </body>
    </html>
  );
}
