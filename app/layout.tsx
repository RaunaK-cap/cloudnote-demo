import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import { FlagsmithProvider } from "@/lib/flagsmith";
import "./globals.css";

const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CloudNote — notes your whole team can think in",
  description: "Offline-first notes with real-time collaboration, backlinks and search that keeps up.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistMono.variable} antialiased`}>
      <body className="text-[13px] leading-relaxed">
        <FlagsmithProvider>{children}</FlagsmithProvider>
      </body>
    </html>
  );
}
