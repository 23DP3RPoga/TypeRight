"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

interface ResultRow {
  id: string;
  wpm: number;
  accuracy: number;
  errors: number;
  duration_seconds: number;
  difficulty: string;
  text_mode: string;
  completed_at: string;
}

export default function HistoryPage() {
  const router = useRouter();
  const supabase = createClient();
  const [results, setResults] = useState<ResultRow[]>([]);
  const [userName, setUserName] = useState<string>("Typist");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) {
        router.push("/login");
        return;
      }

      const metaName = data.user.user_metadata?.full_name;
      if (metaName) setUserName(metaName);

      const { data: rows } = await supabase
        .from("test_results")
        .select("*")
        .eq("user_id", data.user.id)
        .order("completed_at", { ascending: false });

      setResults(rows ?? []);
      setLoading(false);
    });
  }, [supabase, router]);

  const totalTests = results.length;
  const bestWpm = totalTests > 0 ? Math.max(...results.map((r) => r.wpm)) : 0;
  const avgAccuracy =
    totalTests > 0
      ? (results.reduce((sum, r) => sum + Number(r.accuracy), 0) / totalTests).toFixed(1)
      : "0.0";

  return (
    <div className="max-w-[1140px] mx-auto px-4 py-8 space-y-7">
      {/* Header Banner */}
      <div className="rounded-[22px] bg-[#EAF4E8] px-8 sm:px-[45px] py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="text-[13px] font-bold tracking-[1px] text-[#527A55] uppercase">
            YOUR PROGRESS
          </p>
          <h1 className="text-[32px] font-bold text-[#203B2B] mt-1">
            {userName}&apos;s Test History
          </h1>
          <p className="text-[15px] text-[#5D7160] mt-1">
            Review your saved typing tests and track your improvement over time.
          </p>
        </div>

        <Link
          href="/test"
          className="h-[48px] px-7 rounded-[12px] bg-[#2F7548] text-white text-[15px] font-bold inline-flex items-center justify-center hover:bg-[#265f3a] transition shrink-0"
        >
          New Test →
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="h-[118px] rounded-[18px] bg-white border border-[#E0E8E1] px-6 py-4 flex flex-col justify-between">
          <span className="text-[13px] font-bold text-[#7A897E]">PERSONAL BEST</span>
          <span className="text-[36px] font-bold leading-none text-[#2F7548]">
            {bestWpm} <span className="text-[16px] text-[#6C7D70]">WPM</span>
          </span>
        </div>

        <div className="h-[118px] rounded-[18px] bg-white border border-[#E0E8E1] px-6 py-4 flex flex-col justify-between">
          <span className="text-[13px] font-bold text-[#7A897E]">AVG ACCURACY</span>
          <span className="text-[36px] font-bold leading-none text-[#203B2B]">
            {avgAccuracy}%
          </span>
        </div>

        <div className="h-[118px] rounded-[18px] bg-white border border-[#E0E8E1] px-6 py-4 flex flex-col justify-between">
          <span className="text-[13px] font-bold text-[#7A897E]">TESTS COMPLETED</span>
          <span className="text-[36px] font-bold leading-none text-[#203B2B]">
            {totalTests}
          </span>
        </div>
      </div>

      {/* Results Table */}
      <div className="rounded-[20px] bg-white border border-[#E0E8E1] overflow-hidden">
        {loading ? (
          <p className="p-8 text-[15px] text-[#6C7D70]">Loading your results...</p>
        ) : results.length === 0 ? (
          <div className="p-10 text-center space-y-3">
            <p className="text-[16px] font-bold text-[#203B2B]">No saved tests yet</p>
            <p className="text-[14px] text-[#6C7D70]">
              Complete a typing test while logged in to see your history here.
            </p>
            <Link
              href="/test"
              className="inline-flex items-center justify-center h-[44px] px-6 rounded-[11px] bg-[#2F7548] text-white text-[14px] font-bold hover:bg-[#265f3a] transition"
            >
              Take Your First Test
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-[#F7FAF7] text-[12px] font-bold uppercase tracking-wider text-[#7A897E] border-b border-[#E4EBE5]">
                <tr>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Speed</th>
                  <th className="px-6 py-4">Accuracy</th>
                  <th className="px-6 py-4">Errors</th>
                  <th className="px-6 py-4">Mode &amp; Duration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4EBE5] text-[14px]">
                {results.map((r) => (
                  <tr key={r.id} className="hover:bg-[#F7FAF7]/60 transition">
                    <td className="px-6 py-4 text-[#53675A]">
                      {new Date(r.completed_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 font-bold text-[#2F7548]">{r.wpm} WPM</td>
                    <td className="px-6 py-4 font-bold text-[#203B2B]">{r.accuracy}%</td>
                    <td className="px-6 py-4 font-bold text-[#936A45]">{r.errors}</td>
                    <td className="px-6 py-4 text-[#6C7D70]">
                      {r.duration_seconds}s · {r.text_mode} · {r.difficulty}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}