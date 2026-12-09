"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function SignUpPage() {
  const router = useRouter();
  const supabase = createClient();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password.length < 8) {
      return setError("Password must be at least 8 characters long.");
    }
    if (password !== confirmPassword) {
      return setError("Passwords do not match.");
    }
    if (!agreed) {
      return setError("Please agree to the Terms of Service and Privacy Policy.");
    }

    setLoading(true);
    const { error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    });
    setLoading(false);

    if (signUpError) return setError(signUpError.message);
    router.push("/test");
    router.refresh();
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-[90px] py-[36px] flex flex-col lg:flex-row gap-[50px] items-stretch justify-center">
      {/* Left Green Card */}
      <div className="w-full lg:w-[500px] min-h-[730px] rounded-[26px] bg-[#EAF3E8] px-[42px] py-[48px] flex flex-col justify-between">
        <div>
          <p className="text-[14px] font-bold tracking-[1.4px] text-[#4C8052]">
            YOUR PROGRESS STARTS HERE
          </p>
          <h1 className="text-[42px] font-bold leading-[1.2] mt-6">
            <span className="block text-[#203B2B]">Make every</span>
            <span className="block text-[#2F7548]">keystroke count.</span>
          </h1>
          <p className="text-[17px] leading-[1.5] text-[#5E7162] mt-5">
            Create a free account to save results, track progress, and celebrate milestones.
          </p>

          <div className="mt-10 space-y-7">
            <div className="flex items-start gap-4">
              <div className="w-[40px] h-[40px] rounded-full bg-white flex items-center justify-center shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M5 13L10 18L19 7" stroke="#2F7548" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <p className="text-[17px] font-bold text-[#203B2B]">Save your test results</p>
                <p className="text-[14px] text-[#687B6B]">Keep your personal history in one place.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-[40px] h-[40px] rounded-full bg-white flex items-center justify-center shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M4 20V11L12 5L20 11V20" stroke="#2F7548" strokeWidth="2.5" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <p className="text-[17px] font-bold text-[#203B2B]">Build a daily habit</p>
                <p className="text-[14px] text-[#687B6B]">Practice consistently and stay motivated.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-[40px] h-[40px] rounded-full bg-white flex items-center justify-center shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M5 20V14M12 20V9M19 20V4" stroke="#2F7548" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <p className="text-[17px] font-bold text-[#203B2B]">See your improvement</p>
                <p className="text-[14px] text-[#687B6B]">Compare speed and accuracy over time.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-[16px] bg-white border border-[#DFEADF] px-6 py-4">
          <p className="text-[14px] text-[#6C7D70]">Your first goal</p>
          <p className="text-[25px] font-bold text-[#2F7548] mt-0.5">
            Practice for 5 minutes a day
          </p>
        </div>
      </div>

      {/* Right Sign Up Form */}
      <div className="w-full lg:w-[710px] rounded-[26px] bg-white border-[1.5px] border-[#E0E8E1] px-8 sm:px-[55px] py-[44px]">
        <h2 className="text-[31px] font-bold text-[#203B2B]">Create your account</h2>
        <p className="text-[15px] text-[#6C7D70] mt-1">
          Join TypeRight and start improving today.
        </p>

        {error && (
          <div className="mt-4 rounded-[10px] bg-[#FDF2EC] border border-[#E5C6B3] px-4 py-2.5 text-[13px] text-[#936A45]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          <div>
            <label className="block text-[14px] font-bold text-[#354C3B] mb-2">Full name</label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your name"
              className="w-full h-[50px] rounded-[10px] bg-white border-[1.5px] border-[#CCD9CE] px-[18px] text-[15px] placeholder:text-[#9AA79C] focus:outline-none focus:border-[#2F7548]"
            />
          </div>

          <div>
            <label className="block text-[14px] font-bold text-[#354C3B] mb-2">Email address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full h-[50px] rounded-[10px] bg-white border-[1.5px] border-[#CCD9CE] px-[18px] text-[15px] placeholder:text-[#9AA79C] focus:outline-none focus:border-[#2F7548]"
            />
          </div>

          <div>
            <label className="block text-[14px] font-bold text-[#354C3B] mb-2">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full h-[50px] rounded-[10px] bg-white border-[1.5px] border-[#CCD9CE] px-[18px] text-[17px] placeholder:text-[#9AA79C] focus:outline-none focus:border-[#2F7548]"
            />
            <p className="text-[12px] text-[#718174] mt-2">
              Use at least 8 characters, including a number or symbol.
            </p>
          </div>

          <div>
            <label className="block text-[14px] font-bold text-[#354C3B] mb-2">Confirm password</label>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full h-[50px] rounded-[10px] bg-white border-[1.5px] border-[#CCD9CE] px-[18px] text-[17px] placeholder:text-[#9AA79C] focus:outline-none focus:border-[#2F7548]"
            />
          </div>

          <label className="flex items-center gap-3 pt-1 cursor-pointer">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="w-[19px] h-[19px] rounded-[4px] border-[1.5px] border-[#A8B8AA] accent-[#2F7548]"
            />
            <span className="text-[13px] text-[#596B5D]">
              I agree to the <span className="text-[#2F7548] font-bold">Terms of Service</span> and{" "}
              <span className="text-[#2F7548] font-bold">Privacy Policy.</span>
            </span>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-[54px] rounded-[11px] bg-[#2F7548] text-white text-[16px] font-bold hover:bg-[#265f3a] transition disabled:opacity-60"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <p className="text-center text-[14px] text-[#6C7D70] mt-7">
          Already have an account?{" "}
          <Link href="/login" className="text-[#2F7548] font-bold hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}