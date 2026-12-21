import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Masthead } from "@/components/Masthead";
import { Footer } from "@/components/Footer";
import { CompareTray } from "@/components/CompareTray";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "ClarityBegins | See the work before you choose the course",
  description: "Discover yourself, explore careers in depth, try the real work, and decide with someone who has done it.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={sans.variable}>
      <body>
        <div className="preview-flag">Private preview · sample content is illustrative</div>
        <Masthead />
        <main>{children}</main>
        <Footer />
        <CompareTray />
      </body>
    </html>
  );
}
