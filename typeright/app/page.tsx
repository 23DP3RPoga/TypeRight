import Link from "next/link";
import { Check, TrendingUp, BarChart2, ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-16">
      {/* Hero sekcija */}
      <section className="relative overflow-hidden rounded-3xl bg-[#EBF3EB] p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Dekoratīvie apļi */}
        <div className="pointer-events-none absolute -top-10 right-12 w-52 h-52 rounded-full bg-[#DCE9DC]/70" />
        <div className="pointer-events-none absolute bottom-6 right-28 w-24 h-24 rounded-full bg-[#DCE9DC]/60" />

        <div className="relative z-10 space-y-6">
          <span className="inline-block px-3 py-1 rounded-full bg-[#DCEAD9] text-[#2D6A40] text-xs font-semibold tracking-wider uppercase">
            TYPE. IMPROVE. REPEAT.
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight text-[#1E2E23]">
            Master your{" "}
            <span className="text-[#2D6A40] block">typing speed.</span>
          </h1>
          <p className="text-[#526056] text-base sm:text-lg max-w-md">
            Build accuracy, gain confidence, and track your progress with simple, focused typing tests.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/test"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2D6A40] text-white font-semibold hover:bg-[#245533] transition"
            >
              Start Typing <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#how-it-works"
              className="px-6 py-3 rounded-xl bg-white border border-[#D4E2D4] text-[#2D6A40] font-semibold hover:bg-[#F5F9F5] transition"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Labās puses snapshot kartīte */}
        <div className="relative z-10 bg-white rounded-2xl border border-[#DCE8DC] p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6B7A6F]">
              YOUR TYPING SNAPSHOT
            </span>
            <span className="px-2.5 py-1 rounded-full bg-[#EAF3EA] text-[#2D6A40] text-xs font-semibold">
              +12% this week
            </span>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-extrabold text-[#1E2E23]">72</span>
            <span className="text-sm font-semibold text-[#6B7A6F]">WPM</span>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-medium">
              <span className="text-[#6B7A6F]">Accuracy</span>
              <span className="text-[#2D6A40] font-semibold">96.4%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-[#E5EDE5] overflow-hidden">
              <div className="h-full w-[96.4%] rounded-full bg-[#6AB06E]" />
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6B7A6F]">
              PRACTICE PREVIEW
            </span>
            <p className="font-mono text-sm leading-relaxed text-[#526056]">
              The best way to improve is to{" "}
              <span className="text-[#2D6A40] font-semibold">
                practice a little every day.
              </span>
            </p>
            <div className="rounded-lg bg-[#F4F7F4] border border-[#E5EDE5] px-3 py-2 font-mono text-xs text-[#6B7A6F]">
              Steady practice beats speed without accuracy.
            </div>
          </div>
        </div>
      </section>

      {/* Priekšrocību sadaļa */}
      <section id="how-it-works" className="space-y-8 text-center">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#2D6A40]">
            A SIMPLE WAY TO GET BETTER
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1E2E23]">
            Everything you need to improve
          </h2>
        </div>

        <div id="about" className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="bg-white rounded-2xl border border-[#E5EDE5] p-6 flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-[#EAF3EA] text-[#2D6A40] flex items-center justify-center shrink-0">
              <Check className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-[#1E2E23]">Measure your speed</h3>
              <p className="text-sm text-[#6B7A6F]">
                See your words per minute clearly. Know where you stand.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#E5EDE5] p-6 flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-[#F3EAE2] text-[#8E623E] flex items-center justify-center shrink-0">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-[#1E2E23]">Build accuracy</h3>
              <p className="text-sm text-[#6B7A6F]">
                Practice at your pace and reduce mistakes over time.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#E5EDE5] p-6 flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-[#EAF3EA] text-[#2D6A40] flex items-center justify-center shrink-0">
              <BarChart2 className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-[#1E2E23]">Track progress</h3>
              <p className="text-sm text-[#6B7A6F]">
                Review your results and keep moving toward your goals.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}