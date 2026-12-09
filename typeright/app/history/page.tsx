import Link from "next/link";

export default function HomePage() {
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-[75px] pt-[51px] pb-10">
      {/* Hero Container */}
      <section className="relative overflow-hidden rounded-[30px] bg-[#EDF5EC] px-8 sm:px-[45px] py-12 lg:py-0 lg:h-[570px] flex flex-col lg:flex-row items-center justify-between gap-10">
        {/* Decorative Circles */}
        <div className="pointer-events-none absolute -top-[25px] right-[35px] w-[184px] h-[184px] rounded-full bg-[#DBEAD8]" />
        <div className="pointer-events-none absolute bottom-[37px] right-[150px] w-[96px] h-[96px] rounded-full bg-[#E1EBDD]" />

        {/* Left Column */}
        <div className="relative z-10 max-w-[520px]">
          <div className="inline-flex items-center justify-center px-4 h-[34px] rounded-[17px] bg-[#DCEBDC] text-[#3B7147] text-[13px] font-bold tracking-[1px] mb-7">
            TYPE. IMPROVE. REPEAT.
          </div>

          <h1 className="text-[42px] sm:text-[58px] font-bold leading-[1.12] mb-5">
            <span className="block text-[#203B2B]">Master your</span>
            <span className="block text-[#2F7548]">typing speed.</span>
          </h1>

          <p className="text-[19px] leading-[1.47] text-[#53675A] mb-8">
            Build accuracy, gain confidence, and track your
            <br className="hidden sm:inline" /> progress with simple, focused typing tests.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/test"
              className="w-[174px] h-[54px] rounded-[12px] bg-[#2F7548] text-white text-[16px] font-bold inline-flex items-center justify-center hover:bg-[#265f3a] transition"
            >
              Start Typing &nbsp;→
            </Link>
            <a
              href="#how-it-works"
              className="w-[155px] h-[54px] rounded-[12px] bg-white border border-[#C9D9C9] text-[#2F7548] text-[16px] font-bold inline-flex items-center justify-center hover:bg-[#F7FAF7] transition"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Right Snapshot Card */}
        <div className="relative z-10 w-full lg:w-[560px] h-auto lg:h-[350px] rounded-[24px] bg-white border-2 border-[#DCE7DD] p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[14px] text-[#6C7D70]">YOUR TYPING SNAPSHOT</p>
                <div className="flex items-baseline gap-2.5 mt-1">
                  <span className="text-[49px] font-bold leading-none text-[#203B2B]">72</span>
                  <span className="text-[16px] text-[#6C7D70]">WPM</span>
                </div>
              </div>
              <div className="w-[136px] h-[42px] rounded-[12px] bg-[#E6F2E5] text-[#2F7548] text-[14px] font-bold flex items-center justify-center">
                +12% this week
              </div>
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between text-[14px] mb-2">
                <span className="text-[#6C7D70]">Accuracy</span>
                <span className="font-bold text-[#2F7548]">96.4%</span>
              </div>
              <div className="w-full h-[9px] rounded-full bg-[#E9EFEA] overflow-hidden">
                <div className="w-[96.4%] h-full rounded-full bg-[#7DB477]" />
              </div>
            </div>
          </div>

          <div className="mt-5 space-y-2">
            <p className="text-[14px] text-[#6C7D70]">PRACTICE PREVIEW</p>
            <div className="font-mono text-[18px] sm:text-[20px] leading-[1.45]">
              <p className="text-[#7A897E]">The best way to improve is to</p>
              <p className="text-[#2F7548]">practice a little every day.</p>
            </div>
            <div className="h-[34px] rounded-[8px] bg-[#F4F7F4] px-4 flex items-center font-mono text-[13px] text-[#6C7D70]">
              Steady practice beats speed without accuracy.
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Features Section */}
      <section id="how-it-works" className="pt-[45px]">
        <div className="text-center mb-7">
          <p className="text-[14px] font-bold tracking-[1.5px] text-[#6C7D70]">
            A SIMPLE WAY TO GET BETTER
          </p>
          <h2 className="text-[31px] font-bold text-[#203B2B] mt-1">
            Everything you need to improve
          </h2>
        </div>

        <div id="about" className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-[43px] max-w-[1256px] mx-auto">
          {/* Card 1 */}
          <div className="min-h-[112px] rounded-[18px] bg-white border border-[#E0E8E1] p-5 flex items-start gap-4">
            <div className="w-[44px] h-[44px] rounded-full bg-[#E5F1E3] flex items-center justify-center shrink-0">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M5 13L10 18L19 7" stroke="#2F7548" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <h3 className="text-[18px] font-bold text-[#203B2B]">Measure your speed</h3>
              <p className="text-[14px] text-[#6C7D70] leading-[1.45] mt-1">
                See your words per minute clearly. Know where you stand.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="min-h-[112px] rounded-[18px] bg-white border border-[#E0E8E1] p-5 flex items-start gap-4">
            <div className="w-[44px] h-[44px] rounded-full bg-[#F3E9DE] flex items-center justify-center shrink-0">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M4 17L10 11L14 15L20 7" stroke="#936A45" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <h3 className="text-[18px] font-bold text-[#203B2B]">Build accuracy</h3>
              <p className="text-[14px] text-[#6C7D70] leading-[1.45] mt-1">
                Practice at your pace and reduce mistakes over time.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="min-h-[112px] rounded-[18px] bg-white border border-[#E0E8E1] p-5 flex items-start gap-4">
            <div className="w-[44px] h-[44px] rounded-full bg-[#E5F1E3] flex items-center justify-center shrink-0">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M5 19V13M12 19V8M19 19V4" stroke="#2F7548" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <h3 className="text-[18px] font-bold text-[#203B2B]">Track progress</h3>
              <p className="text-[14px] text-[#6C7D70] leading-[1.45] mt-1">
                Review your results and keep moving toward your goals.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}