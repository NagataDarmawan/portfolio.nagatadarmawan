import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "outline";
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
  type?: "button" | "submit" | "reset";
  target?: string;
  rel?: string;
  download?: boolean | string;
}

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  onClick,
  type = "button",
  target,
  rel,
  download,
}: ButtonProps) {
  const baseStyles =
    "group inline-flex -skew-x-12 items-center justify-center border-2 px-6 py-3 text-sm font-semibold shadow-[4px_4px_0_0_var(--color-ink)] transition-all duration-200 cursor-pointer hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none sm:px-7";

  const variants = {
    primary: "border-ink bg-accent text-white hover:bg-accent-hover",
    outline: "border-ink bg-cream text-ink hover:bg-ink hover:text-cream",
  };

  const combinedStyles = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    const isHash = href.startsWith("#");
    const isFile = href.endsWith(".pdf") || Boolean(download);
    const isInternal = href.startsWith("/") && !isFile;

    if (isInternal) {
      return (
        <Link href={href} onClick={onClick} className={combinedStyles}>
          <span className="inline-flex skew-x-12 items-center gap-2">
            {children}
          </span>
        </Link>
      );
    }

    return (
      <a
        href={href}
        onClick={onClick}
        target={isHash ? target : (target ?? "_blank")}
        rel={isHash ? rel : (rel ?? "noopener noreferrer")}
        download={download}
        className={combinedStyles}
      >
        <span className="inline-flex skew-x-12 items-center gap-2">
          {children}
        </span>
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combinedStyles}>
      <span className="inline-flex skew-x-12 items-center gap-2">
        {children}
      </span>
    </button>
  );
}