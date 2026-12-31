import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import Preloader from "@/components/ui/Preloader";
import FloatingAiButton from "@/components/ui/FloatingAiButton";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Nagata Darmawan | Software Developer",
  description:
    "Building Digital Solutions Through Technology. Portfolio of Nagata Darmawan, D4 Teknik Informatika student.",
  icons: {
    icon: "/images/favicon.png",
    shortcut: "/images/favicon.png",
    apple: "/images/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${jetBrainsMono.variable}`}
    >
      <body className="font-sans bg-cream text-ink antialiased">
        <LanguageProvider>
          <Preloader />
          {children}
          <FloatingAiButton />
        </LanguageProvider>
      </body>
    </html>
  );
}