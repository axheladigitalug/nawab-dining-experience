import { Link } from "@tanstack/react-router";
import { ArrowUp, MapPin, Phone, Truck } from "lucide-react";
import { BISTRO, CURRY_HOUSE, EXPRESS, GARDENS_BRANCHES, SOCIALS } from "@/lib/site";
import { Logo } from "./Header";

const quick = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Asian Bistro", to: "/asian-bistro" },
  { label: "Nawab Gardens", to: "/nawab-gardens" },
  { label: "Nawab Express", to: "/nawab-express" },
  { label: "Curry House", to: "/curry-house" },
  { label: "Services & Experiences", to: "/services" },
  { label: "All Menus", to: "/menus" },
  { label: "Blog", to: "/blog" },
  { label: "FAQs", to: "/faqs" },
  { label: "Contact", to: "/contact" },
];

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.8" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="currentColor">
      <path d="M14.2 3c.3 2.2 1.6 3.8 3.8 4.1v2.4a6.7 6.7 0 0 1-3.8-1.2v6.2a5.6 5.6 0 1 1-5.6-5.6c.3 0 .6 0 .9.1v2.6a3 3 0 1 0 2.1 2.9V3h2.6Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative bg-ink text-on-ink">
      <div className="container-x grid gap-14 py-20 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo light />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-on-ink-muted">
            A Kampala dining brand built on generous flavour, warm hospitality and memorable settings —
            from our skyline Asian Bistro and Acacia Mall Curry House to Nawab Gardens across Bugolobi, Kyanja and Munyonyo, plus Nawab Express delivery.
          </p>
          <p className="mt-8 font-serif text-xl italic text-on-ink/90">
            Exceptional flavours. Beautiful spaces. Unforgettable experiences.
          </p>
        </div>
        <div className="lg:col-span-2">
          <h3 className="eyebrow mb-6 text-primary">Quick links</h3>
          <ul className="space-y-3 text-sm">
            {quick.map((q) => (
              <li key={q.to}>
                <Link to={q.to} className="link-underline text-on-ink-muted transition-colors hover:text-on-ink">
                  {q.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-4">
          <h3 className="eyebrow mb-6 text-primary">Our locations</h3>
          <div className="space-y-6 text-sm">
            <div>
              <p className="font-serif text-lg">{BISTRO.name}</p>
              <p className="mt-1.5 flex gap-2 text-on-ink-muted"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{BISTRO.address}</p>
              <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">
                <a href={`tel:${BISTRO.tel}`} className="flex gap-1.5 text-on-ink-muted hover:text-on-ink"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{BISTRO.phone}</a>
                <a href={`tel:${BISTRO.tel2}`} className="flex gap-1.5 text-on-ink-muted hover:text-on-ink"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{BISTRO.phone2}</a>
              </div>
            </div>
            {GARDENS_BRANCHES.map((branch) => (
              <div key={branch.id}>
                <p className="font-serif text-lg">{branch.name}</p>
                <p className="mt-1.5 flex gap-2 text-on-ink-muted"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{branch.address}</p>
                <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">
                  <a href={`tel:${branch.mtnTel}`} className="flex gap-1.5 text-on-ink-muted hover:text-on-ink"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />MTN: {branch.mtn}</a>
                  <a href={`tel:${branch.airtelTel}`} className="flex gap-1.5 text-on-ink-muted hover:text-on-ink"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />Airtel: {branch.airtel}</a>
                </div>
              </div>
            ))}
            <div>
              <p className="font-serif text-lg">{CURRY_HOUSE.name}</p>
              <p className="mt-1.5 flex gap-2 text-on-ink-muted"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{CURRY_HOUSE.address}</p>
              <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">
                <a href={`tel:${CURRY_HOUSE.mtnTel}`} className="flex gap-1.5 text-on-ink-muted hover:text-on-ink"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />MTN: {CURRY_HOUSE.mtn}</a>
                <a href={`tel:${CURRY_HOUSE.airtelTel}`} className="flex gap-1.5 text-on-ink-muted hover:text-on-ink"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />Airtel: {CURRY_HOUSE.airtel}</a>
              </div>
            </div>
            <div>
              <p className="font-serif text-lg">{EXPRESS.name}</p>
              <p className="mt-1.5 flex gap-2 text-on-ink-muted"><Truck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{EXPRESS.mode}</p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-2">
          <h3 className="eyebrow mb-6 text-primary">Follow us</h3>
          <div className="flex gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="flex h-11 w-11 items-center justify-center border border-on-ink/20 text-on-ink transition-colors hover:border-primary hover:bg-primary"
              >
                {s.label === "Instagram" ? <InstagramIcon /> : <TikTokIcon />}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-on-ink/10">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-6 text-xs text-on-ink-muted md:flex-row">
          <p>© {new Date().getFullYear()} Nawabs Group. All rights reserved. Credits to Axhela Digital agency</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-on-ink">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-on-ink">Terms & Conditions</Link>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="group flex h-10 w-10 items-center justify-center border border-on-ink/20 transition-colors hover:border-primary hover:bg-primary"
              aria-label="Back to top"
            >
              <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
