import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { navigation, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <Container>
        <div className="grid grid-cols-12 gap-y-8 py-10 md:gap-x-6 lg:py-12">
          <div className="col-span-12 min-w-0 md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="grid size-7 place-items-center border border-line bg-surface">
                <svg viewBox="0 0 16 16" className="size-3.5 text-signal" aria-hidden="true">
                  <path
                    d="M8 1v14M1 8h14"
                    stroke="currentColor"
                    strokeWidth="0.75"
                    opacity="0.5"
                  />
                  <circle cx="8" cy="8" r="1.75" fill="currentColor" />
                </svg>
              </span>
              <p className="text-[13px] font-medium tracking-[-0.01em] text-paper">
                {site.name}
              </p>
            </div>
            <p className="mt-2 font-mono text-[8.5px] tracking-[0.16em] text-muted uppercase">
              {site.role}
            </p>
            <p className="mt-5 text-[11.5px] leading-5 text-muted">
              {site.location.city}, {site.location.country} · Open to internships
            </p>
          </div>

          <div className="col-span-6 min-w-0 md:col-span-3">
            <p className="eyebrow">Index</p>
            <nav aria-label="Footer" className="mt-3">
              <ul className="space-y-0.5">
                {navigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-block py-1.5 font-mono text-[9px] tracking-[0.1em] text-muted uppercase transition-colors hover:text-paper"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="col-span-6 min-w-0 md:col-span-4">
            <p className="eyebrow">Elsewhere</p>
            <div className="mt-3">
              <SocialLinks />
            </div>
            <a
              href={`mailto:${site.email}`}
              className="mt-2.5 inline-block py-1.5 font-mono text-[9px] tracking-[0.06em] text-muted transition-colors hover:text-paper"
            >
              {site.email}
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line py-5">
          <p className="font-mono text-[8px] tracking-[0.1em] text-muted/70 uppercase">
            © {site.year} {site.name}
          </p>
          <p className="hidden font-mono text-[7.5px] tracking-[0.1em] text-muted/60 uppercase sm:block">
            {site.build}
          </p>
          <a
            href="#main"
            className="group -my-1.5 inline-flex items-center gap-1.5 py-1.5 font-mono text-[8px] tracking-[0.1em] text-muted uppercase transition-colors hover:text-paper"
          >
            Back to top
            <ArrowUp
              size={10}
              strokeWidth={1.6}
              aria-hidden="true"
              className="transition-transform duration-150 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </Container>
    </footer>
  );
}
