import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Mahoriyele | Shisanyama • Car Wash • Pool • Car Services",
  description:
    "Mahoriyele — your ultimate lifestyle destination. World-class shisanyama, professional car wash, refreshing swimming pool, and expert car services all in one place.",
  keywords: ["shisanyama", "car wash", "swimming pool", "car services", "Mahoriyele", "braai", "entertainment"],
  openGraph: {
    title: "Mahoriyele",
    description: "Your ultimate lifestyle destination",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-dark-900 text-stone-100 antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
