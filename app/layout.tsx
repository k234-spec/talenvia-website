import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const sora = Sora({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://talenvia.com"),
  title: {
    default: "Talenvia Consulting — Talent & People Strategy Partners",
    template: "%s | Talenvia Consulting",
  },
  description:
    "Talenvia Consulting helps growing companies hire smarter and build stronger teams through executive search, talent strategy, and HR advisory.",
  keywords: [
    "talent consulting",
    "executive search",
    "recruiting",
    "HR advisory",
    "workforce strategy",
  ],
  openGraph: {
    title: "Talenvia Consulting",
    description:
      "Talent strategy, executive search, and HR advisory for growing companies.",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
