"use client";

import { useEffect } from "react";

const DURATION_MS = 4000;

type Props = {
  message: string;
  onClose: () => void;
};

// 화면 상단에 잠시 나타났다가 사라지는 오류 메시지
export default function Toast({ message, onClose }: Props) {
  useEffect(() => {
    const timer = setTimeout(onClose, DURATION_MS);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      role="alert"
      className="toast fixed inset-x-5 top-5 z-20 mx-auto w-fit max-w-[400px] rounded-[12px] bg-[var(--error)] px-5 py-3.5 text-center text-[16px] leading-[1.4] font-bold text-white shadow-[var(--shadow-card-hover)]"
    >
      {message}
    </div>
  );
}
