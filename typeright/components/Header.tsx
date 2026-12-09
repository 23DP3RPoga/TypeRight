"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => listener.subscription.unsubscribe();
  }, [supabase]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <header className="w-full h-[94px] bg-white border-b border-[#E4EBE5]">
      <div className="max-w-[1440px] mx-auto h-full px-6 md:px-[76px] flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <svg width="48" height="38" viewBox="0 0 48 38" fill="none">
            <path d="M12 36C13 15 30 5 48 2C45 20 34 37 12 36Z" fill="#6D8F64" />
            <path d="M13 36L38 10" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <span className="text-[27px] font-bold tracking-tight leading-none">
            <span className="text-[#203B2B]">Type</span>
            <span className="text-[#65965A]">Right</span>
          </span>
        </Link>

        {/* Nav + Auth */}
        <div className="flex items-center gap-6 md:gap-9 text-[15px]">
          <nav className="hidden md:flex items-center gap-9">
            <Link
              href="/test"
              className={
                pathname === "/test"
                  ? "text-[#2F7548] font-bold"
                  : "text-[#485B4D] hover:text-[#203B2B]"
              }
            >
              Typing Test
            </Link>
            <Link href="/#how-it-works" className="text-[#485B4D] hover:text-[#203B2B]">
              How It Works
            </Link>
            <Link href="/#about" className="text-[#485B4D] hover:text-[#203B2B]">
              About
            </Link>
          </nav>

          {user ? (
            <div className="flex items-center gap-4">
              <Link
                href="/history"
                className={
                  pathname === "/history"
                    ? "text-[#2F7548] font-bold"
                    : "text-[#485B4D] hover:text-[#203B2B]"
                }
              >
                History
              </Link>
              <button
                onClick={handleLogout}
                className="h-[46px] px-6 rounded-[12px] border border-[#CCD9CE] text-[#203B2B] text-[15px] font-bold hover:bg-[#F7FAF7] transition"
              >
                Log Out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-6">
              <Link
                href="/login"
                className={
                  pathname === "/login"
                    ? "text-[#2F7548] font-bold"
                    : "text-[#485B4D] hover:text-[#203B2B]"
                }
              >
                Log In
              </Link>
              <Link
                href="/signup"
                className="w-[132px] h-[46px] rounded-[12px] bg-[#2F7548] text-white text-[15px] font-bold flex items-center justify-center hover:bg-[#265f3a] transition"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}