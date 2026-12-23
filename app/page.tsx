"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Timer from "@/components/Timer";
import Controllers from "@/components/Controllers";
import { useTimerMinutes } from "@/lib/timer-storage";

export default function Home() {
  const minutes = useTimerMinutes();
  const totalMs = minutes * 60 * 1000;

  const [remainingMs, setRemainingMs] = useState(totalMs);
  // 실행 중일 때 타이머가 끝나는 시각(timestamp). null이면 정지 상태
  const [endAt, setEndAt] = useState<number | null>(null);

  // 설정에서 시간이 바뀌면 타이머를 새 시간으로 리셋
  const [prevTotalMs, setPrevTotalMs] = useState(totalMs);
  if (prevTotalMs !== totalMs) {
    setPrevTotalMs(totalMs);
    setRemainingMs(totalMs);
    setEndAt(null);
  }

  useEffect(() => {
    if (endAt === null) return;
    const id = setInterval(() => {
      const left = Math.max(0, endAt - Date.now());
      setRemainingMs(left);
      if (left === 0) setEndAt(null);
    }, 200);
    return () => clearInterval(id);
  }, [endAt]);

  const isRunning = endAt !== null;

  const handleStart = () => {
    if (isRunning || remainingMs <= 0) return;
    setEndAt(Date.now() + remainingMs);
  };

  const handleStop = () => {
    if (endAt === null) return;
    setRemainingMs(Math.max(0, endAt - Date.now()));
    setEndAt(null);
  };

  const handleReset = () => {
    setEndAt(null);
    setRemainingMs(totalMs);
  };

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-8 p-8">
      <h1 className="text-4xl font-bold">pomodoro</h1>
      <Timer remainingMs={remainingMs} />
      <Controllers
        isRunning={isRunning}
        canStart={remainingMs > 0}
        onStart={handleStart}
        onStop={handleStop}
        onReset={handleReset}
      />
      <Link href="/setting" className="underline underline-offset-4 hover:opacity-70">
        설정
      </Link>
    </main>
  );
}
