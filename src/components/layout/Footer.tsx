"use client";

import { socialLinks } from "@/data/socials";
import { useLanguage } from "@/context/LanguageContext";
import { footer as footerId } from "@/data/i18n/id/footer";
import { footer as footerEn } from "@/data/i18n/en/footer";
import { footer as footerJa } from "@/data/i18n/ja/footer";

const CURRENT_YEAR = 2026;

const footerText = {
  id: footerId,
  en: footerEn,
  ja: footerJa,
};

export default function Footer() {
  const { lang } = useLanguage();
  const t = footerText[lang];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-cream/10 bg-ink text-cream">
      {/* Aksen garis tipis oranye di paling atas footer */}
      <div aria-hidden="true" className="h-1 w-full bg-accent" />

      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-12 lg:px-16">
        {/* Bagian Atas: Brand, Navigasi, Sosial */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Kolom Brand */}
          <div className="sm:col-span-2 lg:col-span-6">
            <a
              href="#home"
              className="inline-block text-2xl font-extrabold tracking-tight text-cream transition-opacity hover:opacity-80"
            >
              Nagata<span className="text-accent">.</span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream/65">
              {t.bio}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 font-mono text-xs text-cream/55">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span>{t.location}</span>
            </div>
          </div>

          {/* Kolom Navigasi */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-cream/45">
              {t.navTitle}
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm font-medium">
              {t.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="relative inline-block pb-0.5 text-cream/80 transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-accent after:transition-all after:duration-300 hover:text-cream hover:after:w-full"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom Terhubung */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-cream/45">
              {t.connectTitle}
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm font-medium">
              {socialLinks.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.url}
                    target={social.url.startsWith("http") ? "_blank" : undefined}
                    rel={
                      social.url.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group inline-flex items-center gap-1.5 text-cream/80 transition-colors hover:text-accent"
                  >
                    <span>{social.label}</span>
                    <span
                      aria-hidden="true"
                      className="text-xs opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bagian Bawah: Copyright & Back to Top */}
        <div className="flex flex-col-reverse items-center justify-between gap-4 border-t border-cream/10 py-6 text-xs text-cream/50 sm:flex-row">
          <p className="text-center font-mono sm:text-left">
            &copy; {CURRENT_YEAR} Nagata Darmawan. {t.rights}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex -skew-x-12 cursor-pointer items-center border border-cream/20 bg-cream/5 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-cream transition-colors hover:border-accent hover:bg-accent hover:text-white"
          >
            <span className="inline-flex skew-x-12 items-center gap-1.5">
              {t.backToTop} <span aria-hidden="true">↑</span>
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}