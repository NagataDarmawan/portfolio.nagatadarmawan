"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_EMAIL, socialLinks } from "@/data/socials";
import Button from "@/components/ui/Button";
import { useLanguage } from "@/context/LanguageContext";
import { contact as contactId } from "@/data/i18n/id/contact";
import { contact as contactEn } from "@/data/i18n/en/contact";
import { contact as contactJa } from "@/data/i18n/ja/contact";

const contactText = {
  id: contactId,
  en: contactEn,
  ja: contactJa,
};

export default function Contact() {
  const { lang } = useLanguage();
  const t = contactText[lang];

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  // Tampilkan semua sosial kecuali email (karena email sudah ada di atasnya)
  const contactSocials = socialLinks.filter((s) => s.id !== "email");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const subject = encodeURIComponent(`Halo Nagata — dari ${name}`);
    const body = encodeURIComponent(
      `Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden bg-cream-dark py-20 md:py-28"
    >
      {/* Background Layer: Grid Kotak-Kotak (Sama seperti About & Hero) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-[0.1]"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--color-ink, #111111) 1px, transparent 1px), linear-gradient(to bottom, var(--color-ink, #111111) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage:
              "radial-gradient(ellipse 90% 80% at 50% 45%, black 60%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 90% 80% at 50% 45%, black 60%, transparent 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 md:px-12 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sisi Kiri: Info Kontak */}
          <div className="lg:col-span-5">
            <div className="mb-4 inline-flex w-fit -skew-x-12 items-center border border-ink/15 bg-cream px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
              <span className="skew-x-12">{t.eyebrow}</span>
            </div>

            <h2 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
              {t.titleStart}{" "}
              <span className="text-accent">{t.titleHighlight}</span>
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              {t.subtitle}
            </p>

            {/* Daftar Kontak Langsung */}
            <div className="mt-8 space-y-5 border-t border-ink/15 pt-6">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-ink-muted">
                  {t.emailLabel}
                </p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="mt-1 inline-block text-sm font-bold text-ink transition-colors hover:text-accent sm:text-base"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>

              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-ink-muted">
                  {t.locationLabel}
                </p>
                <p className="mt-1 text-sm font-bold text-ink sm:text-base">
                  {t.locationValue}
                </p>
              </div>

              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-ink-muted">
                  {t.socialLabel}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2.5">
                  {contactSocials.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex -skew-x-12 items-center border border-ink/20 bg-cream px-3.5 py-1.5 font-mono text-xs font-semibold text-ink transition-colors hover:border-accent hover:bg-ink hover:text-cream"
                    >
                      <span className="skew-x-12">{social.label} ↗</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sisi Kanan: Form Pesan */}
          <div className="lg:col-span-7">
            <div className="relative">
              {/* Offset Shadow Oranye */}
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-xl bg-accent"
              />

              <form
                onSubmit={handleSubmit}
                className="relative space-y-5 rounded-xl border border-ink bg-cream p-6 sm:p-8"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-ink"
                    >
                      {t.form.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.form.namePlaceholder}
                      className="mt-2 w-full rounded-lg border border-ink/20 bg-cream-dark px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-ink"
                    >
                      {t.form.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.form.emailPlaceholder}
                      className="mt-2 w-full rounded-lg border border-ink/20 bg-cream-dark px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-ink"
                  >
                    {t.form.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.form.messagePlaceholder}
                    className="mt-2 w-full resize-none rounded-lg border border-ink/20 bg-cream-dark px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <Button
                    type="submit"
                    variant="primary"
                    className="!font-mono !text-xs !font-bold uppercase tracking-wider"
                  >
                    {t.form.submit}
                  </Button>

                  {sent && (
                    <p className="font-mono text-xs font-medium text-accent">
                      {t.form.success}
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}