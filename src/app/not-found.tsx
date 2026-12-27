import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-canvas text-ink flex flex-col items-center justify-center px-6 py-24 text-center">
      <p className="font-mono text-[12px] tracking-[0.14em] uppercase text-ink-soft mb-4">
        Error 404
      </p>
      <h1 className="text-[clamp(48px,9vw,108px)] font-bold tracking-[-0.05em] leading-[0.94] mb-5">
        Page not found.
      </h1>
      <p className="text-[16px] text-ink-soft max-w-[40ch] leading-relaxed mb-8">
        The URL you requested does not exist on this site. Head back to the
        homepage to explore Gurarpit&apos;s work and research.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-[10px] bg-ink text-canvas text-[14px] font-semibold hover:opacity-90 transition-opacity"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to homepage
      </Link>
    </main>
  );
}
