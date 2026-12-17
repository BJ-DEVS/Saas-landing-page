import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import Logo from "@/Components/Logo";

/* ---------- Yahan apna naam aur links badlo ---------- */

const BRAND = "Novacore";
const EMAIL = "Novacore@gmail.com";
const YEAR = 2026; // naye saal par update karein

const COLUMNS = [
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Product",
    links: [
      { label: "Services", href: "#" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Follow",
    links: [
      { label: "LinkedIn", href: "#" },
      { label: "Instagram", href: "#" },
      { label: "YouTube", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t-4 border-[#c5eb53] bg-[#edf4ff] text-ink">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-10 lg:px-6 lg:py-16 xl:px-10">
        <div className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
          {/* Brand */}
          <div>
            <div className="flex h-9 items-center">
              <Logo name={BRAND} />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              We help bridge the gap between vision and execution—turning your goals into
              measurable results with cutting-edge AI, deep data insights, and tailored
              strategy that drives real growth.
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-5 inline-flex items-center gap-2 break-all text-sm font-medium transition-colors hover:text-primary"
            >
              <Mail size={16} className="text-primary" aria-hidden="true" />
              {EMAIL}
            </a>
          </div>

          {/* Links: mobile 2 columns, tablet se 3 */}
          <div className="grid grid-cols-2 items-start gap-8 sm:grid-cols-3 lg:pt-2.5">
            {COLUMNS.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
                      >
                        {link.label}
                        <ArrowRight
                          size={12}
                          className="opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center gap-4 border-t border-primary/10 pt-6 text-xs text-muted sm:flex-row sm:justify-between">
          <p>
            © {YEAR} {BRAND}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-ink">Privacy Policy</Link>
            <Link href="#" className="hover:text-ink">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}