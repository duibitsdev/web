import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative z-10 flex min-h-[75vh] flex-col items-center justify-center px-5 pt-28 text-center">
      <div className="glass-panel max-w-lg rounded-[2rem] p-8 sm:p-12">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#38BDF8]">
          404 / Not Found
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F5F5F7] sm:text-4xl">
          This route drifted past the horizon.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
          Head back to the Duibits home showcase or explore our completed projects archive.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] px-5 py-3 text-xs font-medium text-[#07070A] transition-colors hover:bg-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back Home
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-3 text-xs font-medium text-[#F5F5F7] transition-colors hover:border-[#38BDF8]/60 hover:text-[#38BDF8]"
          >
            <span>View Projects</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
