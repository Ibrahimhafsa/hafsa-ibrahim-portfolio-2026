import type { Metadata } from "next";
import { Anton, Caveat, Inter } from "next/font/google";
import "./globals.css";
import { ChatWidget } from "@/components/chat/ChatWidget";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const caveat = Caveat({
  weight: "700",
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hafsa Ibrahim – AI Engineer portfolio",
  description:
    "Hafsa Ibrahim is an AI Engineer in Karachi building AI agents, MCP tools, automations and full-stack AI apps.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${caveat.variable} ${inter.variable}`}
    >
      <body className="lined-paper min-h-screen font-sans text-ink antialiased">
        {children}
        <ChatWidget />
      </body>
    </html>
  );
}
