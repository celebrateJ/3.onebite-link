"use client";

import { useLayoutEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import TimerSettingInput from "@/components/TimerSettingInput";
import {
  MAX_MINUTES,
  MIN_MINUTES,
  isValidMinutes,
  saveTimerMinutes,
  useTimerMinutes,
} from "@/lib/timer-storage";

export default function SettingPage() {
  const router = useRouter();
  const savedMinutes = useTimerMinutes();
  // 사용자가 입력 중인 값. null이면 저장된 값을 그대로 보여준다
  const [draft, setDraft] = useState<string | null>(null);

  // 페이지를 떠날 때(Activity로 숨겨질 때) 저장하지 않은 입력값은 버린다
  useLayoutEffect(() => {
    return () => setDraft(null);
  }, []);

  const value = draft ?? String(savedMinutes);
  const isEmpty = value.trim() === "";
  const isValid = !isEmpty && isValidMinutes(Number(value));

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isValid) return;
    saveTimerMinutes(Number(value));
    router.push("/");
  };

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-8">
      <h3 className="text-2xl font-bold">Setting</h3>
      <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4">
        <TimerSettingInput value={value} onChange={setDraft} />
        {!isEmpty && !isValid && (
          <p className="text-sm text-red-500">
            {MIN_MINUTES}분 이상, {MAX_MINUTES}분 이하의 정수만 입력할 수 있어요.
          </p>
        )}
        <button
          type="submit"
          disabled={!isValid}
          className="rounded-md border border-current px-4 py-2 font-medium transition-opacity hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-30"
        >
          설정 완료
        </button>
      </form>
    </main>
  );
}
