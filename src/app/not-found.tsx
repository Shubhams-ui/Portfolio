import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";
import { navigation } from "@/lib/site";

export const metadata = {
  title: "404 — Route not found",
  description: "This route is not part of the portfolio.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main" className="flex-1">
        <Container>
          <div className="grid grid-cols-12 gap-y-10 py-14 md:gap-x-10 lg:py-20">
            <div className="col-span-12 min-w-0 md:col-span-7">
              <p className="eyebrow">
                <span className="mr-2 text-alert">ERR / 404</span>
                No route
              </p>

              <h1 className="handwritten mt-2 max-w-[14ch] text-[clamp(3rem,6vw,4.75rem)] leading-[0.92] text-ink">
                This route has no signal.
              </h1>

              <p className="mt-4 max-w-[46ch] font-serif text-[17px] leading-[1.7] text-ink-soft">
                The page you asked for is not part of this portfolio. Everything
                live sits on the home page and in the three case studies.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-ink bg-ink px-5 text-[13px] font-medium text-paper shadow-lift transition-all duration-150 hover:-translate-y-0.5 hover:bg-ink-soft"
                >
                  <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
                  Back to home
                </Link>
                <Link
                  href="/#work"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong bg-card px-5 text-[13px] text-ink shadow-paper transition-all duration-150 hover:-translate-y-0.5 hover:shadow-lift"
                >
                  Selected work
                  <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="col-span-12 min-w-0 md:col-span-5">
              <div className="relative rotate-1 rounded-xl border border-line bg-card p-5 shadow-lift">
                <span
                  className="tape absolute -top-3 left-8 h-[22px] w-20 -rotate-3"
                  aria-hidden="true"
                />
                <div className="flex items-center justify-between border-b border-dashed border-line pb-3">
                  <span className="font-mono text-[11px] tracking-[0.16em] text-ink uppercase">
                    Known routes
                  </span>
                  <span className="font-mono text-[11px] text-muted uppercase">Index</span>
                </div>
                <ul className="divide-y divide-dashed divide-line">
                  {navigation.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="flex items-center justify-between gap-4 py-3 transition-colors hover:text-sage-deep"
                      >
                        <span className="handwritten text-[22px] leading-none text-ink">
                          {item.label}
                        </span>
                        <span className="font-mono text-[11px] text-muted">{item.href}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
