import Link from "next/link";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { Container } from "./Container";
import { MobileNav } from "./MobileNav";
import { NavLinks } from "./NavLinks";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-paper">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link href="/" className="group flex items-baseline gap-2" aria-label="Shubham — home">
          <span className="handwritten text-[30px] leading-none text-ink transition-colors group-hover:text-sage-deep">
            Shubham
          </span>
          <span className="hidden font-mono text-[11px] tracking-[0.14em] text-muted uppercase md:inline">
            / applied ai
          </span>
        </Link>

        <NavLinks className="hidden lg:flex" />

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex">
            <ResumeButton variant="compact" showMeta={false} />
          </span>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
