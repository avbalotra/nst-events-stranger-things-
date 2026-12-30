import type { Metadata } from "next";
import { Cinzel, IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";
import { AtmosphericOverlay } from "@/components/AtmosphericOverlay";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { RegistrationProvider } from "@/components/RegistrationContext";
import { RegistrationModal } from "@/components/RegistrationModal";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-cinzel",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NST Events • Pune Campus 2027",
  description:
    "Year-round hackathons, cultural nights, sports, and campus stories hosted by students at Newton School of Technology, Pune Campus.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen bg-[#080808] text-[#F5F0F0] antialiased">
        <RegistrationProvider>
          <AtmosphericOverlay />
          <Header />
          <main className="relative z-10 animate-page-in">{children}</main>
          <Footer />
          <RegistrationModal />
        </RegistrationProvider>
      </body>
    </html>
  );
}
