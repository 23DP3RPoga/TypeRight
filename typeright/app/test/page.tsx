"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  calculateAccuracy,
  calculateWpm,
  getSampleText,
  type Difficulty,
  type Duration,
  type TextMode,
  type TestSummary,
} from "@/lib/typing";

const DURATIONS: Duration[] = [15, 30, 60, 120];
const DIFFICULTIES: Difficulty[] = ["Easy", "Medium", "Hard"];
const MODES: TextMode[] = ["Words", "Quotes"];

export default function TypingTestPage() {
  const router = useRouter();
  const supabase = createClient();
  const inputRef = useRef<HTMLInputElement>(null);

  const [duration, setDuration] = useState<Duration>(30);
  const [difficulty, setDifficulty] = useState<Difficulty>("Easy");
  const [textMode, setTextMode] = useState<TextMode>("Words");

  const [targetText, setTargetText] = useState<string>(
    "Learning a new skill takes time, patience, and consistent practice. Start slowly and build your rhythm."
  );
  const [typedText, setTypedText] = useState<string>("");
  const [timeLeft, setTimeLeft] = useState<number>(30);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const correctChars = typedText
    .split("")
    .filter((char, idx) => char === targetText[idx]).length;
  const errors = typedText.length - correctChars;
  const elapsedSeconds = duration - timeLeft;
  const liveWpm = calculateWpm(correctChars, elapsedSeconds > 0 ? elapsedSeconds : 1);
  const accuracy = calculateAccuracy(correctChars, typedText.length);

  const finishTest = useCallback(async () => {
    if (isFinished) return;
    setIsRunning(false);
    setIsFinished(true);

    const finalElapsed = duration - timeLeft > 0 ? duration - timeLeft : duration;
    const finalWpm = calculateWpm(correctChars, finalElapsed);
    const finalAccuracy = calculateAccuracy(correctChars, typedText.length);
    const correctWords = typedText
      .trim()
      .split(/\s+/)
      .filter((word, idx) => word && word === targetText.split(/\s+/)[idx]).length;

    const summary: TestSummary = {
      wpm: finalWpm,
      accuracy: finalAccuracy,
      errors,
      correctChars,
      correctWords,
      durationSeconds: duration,
      difficulty,
      textMode,
      completedAt: new Date().toISOString(),
    };

    sessionStorage.setItem("typeright_last_result", JSON.stringify(summary));

    const { data: authData } = await supabase.auth.getUser();
    if (authData.user) {
      await supabase.from("test_results").insert({
        user_id: authData.user.id,
        wpm: summary.wpm,
        accuracy: summary.accuracy,
        errors: summary.errors,
        correct_chars: summary.correctChars,
        correct_words: summary.correctWords,
        duration_seconds: summary.durationSeconds,
        difficulty: summary.difficulty,
        text_mode: summary.textMode,
      });
    }

    router.push("/results");
  }, [
    isFinished,
    duration,
    timeLeft,
    correctChars,
    typedText,
    targetText,
    errors,
    difficulty,
    textMode,
    supabase,
    router,
  ]);

  useEffect(() => {
    if (!isRunning) return;
    if (timeLeft <= 0) {
      finishTest();
      return;
    }
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [isRunning, timeLeft, finishTest]);

  const handleRestart = (
    newDuration: Duration = duration,
    newDifficulty: Difficulty = difficulty,
    newMode: TextMode = textMode
  ) => {
    setIsRunning(false);
    setIsFinished(false);
    setTypedText("");
    setTimeLeft(newDuration);
    setTargetText(getSampleText(newMode, newDifficulty));
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isFinished) return;
    const value = e.target.value;
    if (!isRunning && value.length > 0) setIsRunning(true);
    setTypedText(value);
    if (value.length >= targetText.length) finishTest();
  };

  const formattedTime = `00:${String(timeLeft).padStart(2, "0")}`;

  return (
    <div className="max-w-[940px] mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-7">
        <h1 className="text-[35px] font-bold text-[#203B2B]">Ready, set, type.</h1>
        <p className="text-[16px] text-[#6C7D70] mt-1">
          Focus on accuracy first. Speed will follow.
        </p>
      </div>

      {/* Settings Bar */}
      <div className="min-h-[70px] rounded-[16px] bg-white border border-[#DFE8DF] px-6 sm:px-[35px] py-3 flex flex-wrap items-center justify-between gap-4 mb-[30px]">
        <div className="flex flex-wrap items-center gap-6 sm:gap-9">
          <div>
            <span className="block text-[12px] font-bold text-[#7A897E] mb-1">
              TEST DURATION
            </span>
            <div className="flex items-center gap-3 text-[14px] font-bold">
              {DURATIONS.map((d) => (
                <button
                  key={d}
                  onClick={() => {
                    setDuration(d);
                    handleRestart(d, difficulty, textMode);
                  }}
                  className={
                    duration === d
                      ? "px-3 py-0.5 rounded-[6px] bg-[#E6F2E5] text-[#2F7548] text-[12px]"
                      : "text-[#6C7D70] hover:text-[#203B2B]"
                  }
                >
                  {d} sec
                </button>
              ))}
            </div>
          </div>

          <div className="hidden sm:block h-[39px] w-px bg-[#E0E8E1]" />

          <div>
            <span className="block text-[12px] font-bold text-[#7A897E] mb-1">
              DIFFICULTY
            </span>
            <select
              value={difficulty}
              onChange={(e) => {
                const val = e.target.value as Difficulty;
                setDifficulty(val);
                handleRestart(duration, val, textMode);
              }}
              className="text-[15px] font-bold text-[#2F7548] bg-transparent focus:outline-none cursor-pointer"
            >
              {DIFFICULTIES.map((lvl) => (
                <option key={lvl} value={lvl}>{lvl}</option>
              ))}
            </select>
          </div>

          <div className="hidden sm:block h-[39px] w-px bg-[#E0E8E1]" />

          <div>
            <span className="block text-[12px] font-bold text-[#7A897E] mb-1">
              TEXT MODE
            </span>
            <select
              value={textMode}
              onChange={(e) => {
                const val = e.target.value as TextMode;
                setTextMode(val);
                handleRestart(duration, difficulty, val);
              }}
              className="text-[15px] font-bold text-[#2F7548] bg-transparent focus:outline-none cursor-pointer"
            >
              {MODES.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>
        </div>

        <button
          onClick={() => handleRestart()}
          className="w-[145px] h-[35px] rounded-[9px] bg-[#F4EAE0] text-[#936A45] text-[13px] font-bold hover:bg-[#ecdcc9] transition"
        >
          Restart ↻
        </button>
      </div>

      {/* Main Test Card */}
      <div className="rounded-[22px] bg-white border-[1.5px] border-[#DFE8DF] p-6 sm:p-[35px]">
        {/* 4 Metric Tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-[17px] mb-8">
          <div className="h-[93px] rounded-[14px] bg-[#F1F7F0] px-[22px] flex flex-col justify-center">
            <span className="text-[12px] font-bold text-[#7A897E]">TIME LEFT</span>
            <span className="text-[36px] font-bold leading-tight text-[#2F7548]">
              {formattedTime}
            </span>
          </div>
          <div className="h-[93px] rounded-[14px] bg-[#F7F8F6] border border-[#EBEFEB] px-[22px] flex flex-col justify-center">
            <span className="text-[12px] font-bold text-[#7A897E]">WPM</span>
            <span className="text-[36px] font-bold leading-tight text-[#203B2B]">
              {isRunning || typedText.length > 0 ? liveWpm : 0}
            </span>
          </div>
          <div className="h-[93px] rounded-[14px] bg-[#F7F8F6] border border-[#EBEFEB] px-[22px] flex flex-col justify-center">
            <span className="text-[12px] font-bold text-[#7A897E]">ACCURACY</span>
            <span className="text-[36px] font-bold leading-tight text-[#203B2B]">
              {accuracy}%
            </span>
          </div>
          <div className="h-[93px] rounded-[14px] bg-[#F7F8F6] border border-[#EBEFEB] px-[22px] flex flex-col justify-center">
            <span className="text-[12px] font-bold text-[#7A897E]">ERRORS</span>
            <span className="text-[36px] font-bold leading-tight text-[#936A45]">
              {errors}
            </span>
          </div>
        </div>

        {/* Text Prompt */}
        <p className="text-[13px] font-bold tracking-[1px] text-[#7A897E] mb-3">
          TYPE THE TEXT BELOW
        </p>
        <div
          onClick={() => inputRef.current?.focus()}
          className="min-h-[153px] rounded-[14px] bg-[#F8FAF8] border border-[#E4EBE5] px-[30px] py-6 font-mono text-[22px] sm:text-[25px] leading-[1.48] select-none cursor-text mb-5"
        >
          {targetText.split("").map((char, idx) => {
            let colorClass = "text-[#849187]";
            if (idx < typedText.length) {
              colorClass =
                typedText[idx] === char
                  ? "text-[#2F7548]"
                  : "text-[#936A45] bg-[#F4EAE0] rounded";
            } else if (idx === typedText.length) {
              colorClass = "text-[#203B2B] underline decoration-[#2F7548] decoration-2";
            }
            return (
              <span key={idx} className={colorClass}>
                {char}
              </span>
            );
          })}
        </div>

        {/* Input */}
        <input
          ref={inputRef}
          type="text"
          value={typedText}
          onChange={handleInputChange}
          placeholder="Start typing here..."
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          className="w-full h-[53px] rounded-[10px] bg-white border-2 border-[#8CAF87] px-5 text-[15px] text-[#203B2B] placeholder:text-[#9AA79C] focus:outline-none focus:border-[#2F7548]"
        />
      </div>

      {/* Bottom Action */}
      <div className="text-center mt-6 space-y-3">
        <p className="text-[14px] text-[#6C7D70]">
          Press the restart button to begin a new test.
        </p>
        <button
          onClick={() => {
            if (!isRunning) setIsRunning(true);
            inputRef.current?.focus();
          }}
          className="w-[220px] h-[50px] rounded-[12px] bg-[#2F7548] text-white text-[16px] font-bold hover:bg-[#265f3a] transition"
        >
          Start Test
        </button>
      </div>
    </div>
  );
}