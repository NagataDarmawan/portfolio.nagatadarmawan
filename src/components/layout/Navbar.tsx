"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import { useLanguage } from "@/context/LanguageContext";

const translations = {
  id: {
    links: [
      { label: "Tentang", href: "/#about" },
      { label: "Proyek", href: "/projects" },
      { label: "Keahlian", href: "/#skills" },
      { label: "Pendidikan & Sertifikat", href: "/#education" },
    ],
    contact: "Hubungi",
  },
  en: {
    links: [
      { label: "About", href: "/#about" },
      { label: "Projects", href: "/projects" },
      { label: "Skills", href: "/#skills" },
      { label: "Education & Certificates", href: "/#education" },
    ],
    contact: "Contact",
  },
  ja: {
    links: [
      { label: "概要", href: "/#about" },
      { label: "プロジェクト", href: "/projects" },
      { label: "スキル", href: "/#skills" },
      { label: "学歴・資格", href: "/#education" },
    ],
    contact: "お問い合わせ",
  },
};

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { lang } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();

  const t = translations[lang];

  const handleContactClick = () => {
    setIsOpen(false);
    if (pathname === "/") {
      const target = document.getElementById("contact");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.pushState(null, "", "#contact");
      }
    } else {
      router.push("/#contact");
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Kunci scroll halaman saat menu full-screen mobile terbuka
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const hamburgerColor = isScrolled || isOpen ? "bg-cream" : "bg-accent";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isOpen
            ? "border-b border-cream/20 bg-transparent py-5 md:py-6"
            : isScrolled
              ? "border-b border-ink/15 bg-accent/85 py-3 shadow-md backdrop-blur-md md:py-3.5"
              : "border-b border-transparent bg-transparent py-5 md:py-6"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-6 md:px-12 lg:px-16">
          {/* Logo */}
          <Link
            href="/#home"
            onClick={() => setIsOpen(false)}
            className={`text-lg font-bold tracking-tight transition-opacity hover:opacity-80 ${
              isScrolled || isOpen ? "text-cream" : "text-accent"
            }`}
          >
            Nagata.
          </Link>

          {/* Desktop Navigation + Actions di Kanan */}
          <div className="hidden items-center gap-6 md:flex">
            <nav className="flex items-center gap-6 text-sm font-semibold">
              {t.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative pb-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:transition-all after:duration-300 hover:after:w-full ${
                    isScrolled
                      ? "text-cream after:bg-cream"
                      : "text-accent after:bg-accent"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Dropdown Bahasa (ID / EN / JA) */}
            <LanguageSwitcher isScrolled={isScrolled} />

            {/* Tombol Contact / Hubungi (Oranye di Hero, Cream saat di-scroll) */}
            <Button
              variant="primary"
              onClick={handleContactClick}
              className={`!px-5 !py-2 !text-xs ${
                isScrolled
                  ? "!bg-cream !text-ink hover:!bg-cream-dark"
                  : "!bg-accent !text-white hover:!bg-accent-hover"
              }`}
            >
              {t.contact}
            </Button>
          </div>

          {/* Mobile Actions (Bahasa + Hamburger) */}
          <div className="flex items-center gap-3 md:hidden">
            <LanguageSwitcher
              compact
              isScrolled={isScrolled}
              isOpenMenu={isOpen}
            />

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
              aria-expanded={isOpen}
              className="flex h-10 w-10 cursor-pointer flex-col items-center justify-center gap-1.5"
            >
              <span
                className={`h-0.5 w-6 transition-all duration-300 ${hamburgerColor} ${
                  isOpen ? "translate-y-2 rotate-45" : ""
                }`}
              />
              <span
                className={`h-0.5 w-6 transition-all duration-300 ${hamburgerColor} ${
                  isOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`h-0.5 w-6 transition-all duration-300 ${hamburgerColor} ${
                  isOpen ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Glassmorphism Overlay Menu */}
      <div
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center bg-accent/70 px-6 backdrop-blur-xl transition-all duration-300 md:hidden ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <nav className="flex w-full max-w-xs flex-col items-center text-center">
          {t.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="w-full border-b border-cream/25 py-4 text-xl font-extrabold tracking-tight text-cream transition-colors duration-200 hover:text-ink"
            >
              {link.label}
            </Link>
          ))}

          <div className="mt-6 w-full">
            <Button
              variant="primary"
              className="w-full !bg-cream !py-3.5 !text-sm !text-ink hover:!bg-cream-dark"
              onClick={handleContactClick}
            >
              {t.contact}
            </Button>
          </div>
        </nav>
      </div>
    </>
  );
}