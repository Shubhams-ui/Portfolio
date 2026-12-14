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
          <div className="grid grid-cols-12 gap-y-10 py-16 md:gap-x-8 lg:py-24">
            <div className="col-span-12 min-w-0 md:col-span-7">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] tracking-[0.16em] text-alert tabular-nums">
                  ERR / 404
                </span>
                <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
                <span className="eyebrow">No route</span>
              </div>

              <h1 className="mt-6 max-w-[16ch] text-4xl leading-[1.02] font-medium tracking-[-0.045em] text-paper sm:text-5xl lg:text-6xl">
                This route has no signal.
              </h1>

              <p className="mt-5 max-w-[46ch] text-[14px] leading-7 text-muted">
                The page you asked for is not part of this portfolio. Everything
                live sits on the home page and in the three case studies.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link
                  href="/"
                  className="inline-flex h-10 items-center gap-2 border border-signal bg-signal px-4 text-[13px] font-medium text-ink transition-colors duration-150 hover:border-[#74efb8] hover:bg-[#74efb8]"
                >
                  <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
                  Back to home
                </Link>
                <Link
                  href="/#work"
                  className="inline-flex h-10 items-center gap-2 border border-line-strong px-4 text-[13px] text-paper transition-colors duration-150 hover:border-white/25 hover:bg-white/[0.03]"
                >
                  Selected work
                  <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="col-span-12 min-w-0 md:col-span-5">
              <div className="border border-line bg-surface">
                <div className="flex items-center justify-between border-b border-line px-4 py-3">
                  <span className="font-mono text-[9px] tracking-[0.14em] text-paper uppercase">
                    Known routes
                  </span>
                  <span className="font-mono text-[7.5px] tracking-[0.1em] text-muted uppercase">
                    Index
                  </span>
                </div>
                <ul className="divide-y divide-line">
                  {navigation.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="flex items-center justify-between gap-4 px-4 py-3 transition-colors hover:bg-white/[0.03]"
                      >
                        <span className="text-[12.5px] text-paper">{item.label}</span>
                        <span className="font-mono text-[8px] tracking-[0.08em] text-muted">
                          {item.href}
                        </span>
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
