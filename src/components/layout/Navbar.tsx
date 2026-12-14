import Link from "next/link";
import { navigation, site } from "@/lib/site";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { Container } from "./Container";
import { MobileNav } from "./MobileNav";

function Logotype() {
  return (
    <Link
      href="/"
      className="group flex items-center gap-3"
      aria-label={`${site.name} — home`}
    >
      <span className="grid size-8 place-items-center border border-line bg-surface transition-colors duration-150 group-hover:border-signal/40">
        <svg viewBox="0 0 16 16" className="size-4 text-signal" aria-hidden="true">
          <path
            d="M8 1v14M1 8h14"
            stroke="currentColor"
            strokeWidth="0.75"
            opacity="0.5"
          />
          <circle cx="8" cy="8" r="1.75" fill="currentColor" />
        </svg>
      </span>
      <span className="leading-none">
        <span className="block text-[13px] font-medium tracking-[-0.01em] text-paper">
          {site.name}
        </span>
        <span className="mt-1.5 block font-mono text-[8.5px] tracking-[0.16em] whitespace-nowrap text-muted uppercase">
          Applied AI Engineer
        </span>
      </span>
    </Link>
  );
}

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Logotype />

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="py-2 -my-2 font-mono text-[10px] tracking-[0.14em] text-muted uppercase transition-colors duration-150 hover:text-paper"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 xl:flex">
            <span className="size-1.5 bg-signal" aria-hidden="true" />
            <span className="font-mono text-[9px] tracking-[0.14em] text-muted uppercase">
              Open to internships
            </span>
          </span>
          <span className="mx-1 hidden h-4 w-px bg-line xl:block" aria-hidden="true" />
          <span className="hidden sm:inline-flex">
            <ResumeButton variant="compact" showMeta={false} />
          </span>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
