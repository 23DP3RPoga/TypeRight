"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);
    const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);

    if (authError) return setError(authError.message);
    router.push("/test");
    router.refresh();
  };

  const handleForgotPassword = async () => {
    setError(null);
    setMessage(null);
    if (!email) return setError("Enter your email address first to reset your password.");
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email);
    if (resetError) return setError(resetError.message);
    setMessage("Password reset instructions have been sent to your email.");
  };

  const handleGoogleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/test` },
    });
  };

  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-[110px] py-[46px] flex flex-col lg:flex-row items-center lg:items-start justify-center lg:justify-start gap-12 lg:gap-[165px]">
      {/* Left Illustration */}
      <div className="lg:pt-[150px] flex flex-col items-start">
        <div className="relative w-[284px] h-[284px] rounded-full bg-[#E6F0E4] flex items-center justify-center mb-6">
          <div className="absolute top-[42px] right-[38px] w-[164px] h-[164px] rounded-full bg-[#D7E8D4]" />
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-[148px] h-[98px] rounded-[16px] bg-white border-2 border-[#C9DCC7] p-[17px] flex flex-col justify-center gap-3">
              <div className="w-[114px] h-[9px] rounded-[4px] bg-[#D6E4D5]" />
              <div className="w-[72px] h-[9px] rounded-[4px] bg-[#D6E4D5]" />
              <div className="w-[97px] h-[9px] rounded-[4px] bg-[#7DB477]" />
            </div>
            <svg width="46" height="36" viewBox="0 0 46 36" fill="none" className="-mt-1">
              <path d="M5 18L18 31L41 5" stroke="#2F7548" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        <h1 className="text-[24px] font-bold text-[#203B2B]">Welcome back.</h1>
        <p className="text-[16px] text-[#647568] mt-1.5">Your next personal best starts here.</p>
        <p className="text-[14px] text-[#936A45] mt-3">Small steps. Better typing. Real progress.</p>
      </div>

      {/* Right Form Card */}
      <div className="w-full max-w-[490px] rounded-[24px] bg-white border-[1.5px] border-[#E0E8E1] px-8 sm:px-[45px] py-[44px]">
        <h2 className="text-[31px] font-bold text-[#203B2B]">Log in to TypeRight</h2>
        <p className="text-[15px] text-[#6C7D70] mt-1">
          Continue your journey to faster, more accurate typing.
        </p>

        {error && (
          <div className="mt-4 rounded-[10px] bg-[#FDF2EC] border border-[#E5C6B3] px-4 py-2.5 text-[13px] text-[#936A45]">
            {error}
          </div>
        )}
        {message && (
          <div className="mt-4 rounded-[10px] bg-[#E6F2E5] border border-[#C9D9C9] px-4 py-2.5 text-[13px] text-[#2F7548]">
            {message}
          </div>
        )}

        <form onSubmit={handleLogin} className="mt-7 space-y-5">
          <div>
            <label className="block text-[14px] font-bold text-[#354C3B] mb-2">
              Email address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full h-[54px] rounded-[10px] bg-white border-[1.5px] border-[#CCD9CE] px-[18px] text-[15px] text-[#203B2B] placeholder:text-[#9AA79C] focus:outline-none focus:border-[#2F7548]"
            />
          </div>

          <div>
            <label className="block text-[14px] font-bold text-[#354C3B] mb-2">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full h-[54px] rounded-[10px] bg-white border-[1.5px] border-[#CCD9CE] px-[18px] text-[17px] text-[#203B2B] placeholder:text-[#9AA79C] focus:outline-none focus:border-[#2F7548]"
            />
            <div className="text-right mt-2">
              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-[13px] font-bold text-[#2F7548] hover:underline"
              >
                Forgot password?
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-[54px] rounded-[11px] bg-[#2F7548] text-white text-[16px] font-bold hover:bg-[#265f3a] transition disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Log In"}
          </button>
        </form>

        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-[#E0E8E1]" />
          <span className="text-[13px] text-[#89968C]">OR</span>
          <div className="flex-1 h-px bg-[#E0E8E1]" />
        </div>

        <button
          type="button"
          onClick={handleGoogleLogin}
          className="w-full h-[52px] rounded-[11px] bg-white border-[1.5px] border-[#CCD9CE] text-[15px] font-bold text-[#354C3B] flex items-center justify-center gap-3 hover:bg-[#F7FAF7] transition"
        >
          <span className="w-[18px] h-[18px] rounded-full border-[1.5px] border-[#6C7D70] bg-white inline-block" />
          Continue with Google
        </button>

        <p className="text-center text-[14px] text-[#6C7D70] mt-6">
          New to TypeRight?{" "}
          <Link href="/signup" className="text-[#2F7548] font-bold hover:underline">
            Create an account
          </Link>
        </p>

        <div className="mt-5 h-[63px] rounded-[11px] bg-[#F2F7F1] px-5 flex flex-col justify-center text-[12px]">
          <span className="text-[#617365]">By continuing, you agree to our</span>
          <span className="font-bold text-[#2F7548]">Terms of Service and Privacy Policy.</span>
        </div>
      </div>
    </div>
  );
}