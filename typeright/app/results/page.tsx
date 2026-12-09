"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import type { TestSummary } from "@/lib/typing";

export default function ResultsPage() {
  const supabase = createClient();
  const [result, setResult] = useState<TestSummary>({
    wpm: 72,
    accuracy: 96.4,
    errors: 3,
    correctChars: 180,
    correctWords: 68,
    durationSeconds: 30,
    difficulty: "Easy",
    textMode: "Words",
    completedAt: "",
  });
  const [personalBest, setPersonalBest] = useState<number>(76);
  const [historyWpms, setHistoryWpms] = useState<number[]>([44, 54, 62, 70, 78, 72]);

  useEffect(() => {
    const raw = sessionStorage.getItem("typeright_last_result");
    if (raw) {
      const parsed: TestSummary = JSON.parse(raw);
      setResult(parsed);
      setPersonalBest((prev) => Math.max(prev, parsed.wpm));
    }

    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) return;
      const { data: rows } = await supabase
        .from("test_results")
        .select("wpm")
        .eq("user_id", data.user.id)
        .order("completed_at", { ascending: false })
        .limit(6);

      if (rows && rows.length > 0) {
        const wpms = rows.map((r) => r.wpm).reverse();
        setHistoryWpms(wpms);
        setPersonalBest(Math.max(...wpms));
      }
    });
  }, [supabase]);

  // Pad to 6 points so chart matches the 6-bar layout
  const chartData =
    historyWpms.length >= 6
      ? historyWpms.slice(-6)
      : [...Array(6 - historyWpms.length).fill(historyWpms[0] ?? 40), ...historyWpms];
  const maxVal = Math.max(...chartData, 85);

  const chartPoints = chartData.map((val, i) => {
    const x = 69 + i * 95;
    const barH = Math.max(30, Math.round((val / maxVal) * 130));
    const y = 175 - barH;
    return { x, y, barH };
  });

  const linePath = chartPoints
    .map((p, idx) => `${idx === 0 ? "M" : "L"}${p.x} ${p.y}`)
    .join(" ");

  return (
    <div className="max-w-[1140px] mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-7">
        <h1 className="text-[35px] font-bold text-[#203B2B]">Test complete!</h1>
        <p className="text-[16px] text-[#6C7D70] mt-1">
          Every test is a step toward your personal best.
        </p>
      </div>

      {/* Top Green Banner */}
      <div className="min-h-[205px] rounded-[22px] bg-[#EAF4E8] px-8 sm:px-[52px] py-7 flex flex-col md:flex-row items-center justify-between gap-6 mb-7">
        <div className="flex flex-col sm:flex-row items-center gap-7 text-center sm:text-left">
          <div className="w-[96px] h-[96px] rounded-full bg-white flex items-center justify-center shrink-0">
            <svg width="52" height="40" viewBox="0 0 52 40" fill="none">
              <path
                d="M5 21L19 35L47 5"
                stroke="#2F7548"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div>
            <p className="text-[14px] font-bold tracking-[1px] text-[#527A55]">
              YOUR TYPING SCORE
            </p>
            <div className="flex items-baseline justify-center sm:justify-start gap-2.5 my-1">
              <span className="text-[66px] font-bold leading-none text-[#203B2B]">
                {result.wpm}
              </span>
              <span className="text-[23px] font-bold text-[#6C7D70]">WPM</span>
            </div>
            <p className="text-[15px] text-[#5D7160]">
              Great effort — keep practicing to beat your best.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3.5 w-full md:w-[220px]">
          <div className="h-[46px] rounded-[12px] bg-white border border-[#D4E4D1] flex items-center justify-center text-[14px] font-bold text-[#2F7548]">
            Personal best: {personalBest} WPM
          </div>
          <Link
            href="/test"
            className="h-[46px] rounded-[12px] bg-[#2F7548] text-white text-[14px] font-bold flex items-center justify-center hover:bg-[#265f3a] transition"
          >
            Try Again ↻
          </Link>
        </div>
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-7">
        <div className="h-[124px] rounded-[18px] bg-white border border-[#E0E8E1] px-[25px] py-4 flex flex-col justify-between">
          <span className="text-[13px] font-bold text-[#7A897E]">ACCURACY</span>
          <span className="text-[38px] font-bold leading-none text-[#2F7548]">
            {result.accuracy}%
          </span>
          <span className="text-[13px] text-[#6C7D70]">Excellent consistency</span>
        </div>

        <div className="h-[124px] rounded-[18px] bg-white border border-[#E0E8E1] px-[25px] py-4 flex flex-col justify-between">
          <span className="text-[13px] font-bold text-[#7A897E]">CORRECT WORDS</span>
          <span className="text-[38px] font-bold leading-none text-[#203B2B]">
            {result.correctWords}
          </span>
          <span className="text-[13px] text-[#6C7D70]">Words typed correctly</span>
        </div>

        <div className="h-[124px] rounded-[18px] bg-white border border-[#E0E8E1] px-[25px] py-4 flex flex-col justify-between">
          <span className="text-[13px] font-bold text-[#7A897E]">ERRORS</span>
          <span className="text-[38px] font-bold leading-none text-[#936A45]">
            {result.errors}
          </span>
          <span className="text-[13px] text-[#6C7D70]">Mistakes to improve on</span>
        </div>

        <div className="h-[124px] rounded-[18px] bg-white border border-[#E0E8E1] px-[25px] py-4 flex flex-col justify-between">
          <span className="text-[13px] font-bold text-[#7A897E]">TEST DURATION</span>
          <span className="text-[38px] font-bold leading-none text-[#203B2B]">
            {result.durationSeconds} sec
          </span>
          <span className="text-[13px] text-[#6C7D70]">
            {result.textMode} mode · {result.difficulty}
          </span>
        </div>
      </div>

      {/* Bottom Row: Chart + Next Steps */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-[25px]">
        {/* Performance Overview Chart */}
        <div className="lg:col-span-8 min-h-[275px] rounded-[20px] bg-white border border-[#E0E8E1] p-[30px] flex flex-col justify-between">
          <div>
            <h2 className="text-[19px] font-bold text-[#203B2B]">Performance overview</h2>
            <p className="text-[13px] text-[#7A897E] mt-1">
              Your speed and accuracy at a glance
            </p>
          </div>

          <svg viewBox="0 0 640 190" className="w-full h-[175px] mt-2">
            <path d="M20 175H620M20 133H620M20 91H620" stroke="#EEF2EE" strokeWidth="1.5" />
            {chartPoints.map((p, idx) => (
              <rect
                key={idx}
                x={p.x - 24}
                y={p.y}
                width="48"
                height={p.barH}
                rx="7"
                fill="#A9CBA3"
              />
            ))}
            <path
              d={linePath}
              fill="none"
              stroke="#2F7548"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {chartPoints.map((p, idx) => (
              <circle key={idx} cx={p.x} cy={p.y} r="5" fill="#2F7548" />
            ))}
          </svg>
        </div>

        {/* Next Steps */}
        <div className="lg:col-span-4 min-h-[275px] rounded-[20px] bg-white border border-[#E0E8E1] p-[30px] flex flex-col justify-between">
          <div>
            <h2 className="text-[19px] font-bold text-[#203B2B]">Next steps</h2>
            <p className="text-[14px] text-[#6C7D70] mt-1.5">Keep your momentum going.</p>

            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-[26px] h-[26px] rounded-full bg-[#E5F1E3] flex items-center justify-center shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M5 13L10 18L19 7" stroke="#2F7548" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span className="text-[14px] text-[#354C3B]">
                  Practice for five minutes daily
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-[26px] h-[26px] rounded-full bg-[#F3E9DE] flex items-center justify-center shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M4 17L10 11L14 15L20 7" stroke="#936A45" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span className="text-[14px] text-[#354C3B]">
                  Focus on accuracy before speed
                </span>
              </div>
            </div>
          </div>

          <Link
            href="/test"
            className="w-full h-[48px] rounded-[11px] bg-[#2F7548] text-white text-[15px] font-bold flex items-center justify-center hover:bg-[#265f3a] transition mt-6"
          >
            Start Another Test
          </Link>
        </div>
      </div>
    </div>
  );
}