import type { ReactNode } from "react";

// 헤더와 사이드바 없이 로고와 폼만 가운데에 보여주는 레이아웃
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-5 py-9">
      <div className="w-full max-w-[400px]">
        <p className="mb-7 text-center text-[26px] leading-[1.3] font-bold text-[var(--accent-strong)]">
          한입 링크
        </p>
        {children}
      </div>
    </main>
  );
}
