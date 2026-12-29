"use client";

import type { ReactNode } from "react";
import SaveButton from "@/components/common/SaveButton";

type Props = {
  submitLabel: string;
  children: ReactNode;
};

export default function AuthForm({ submitLabel, children }: Props) {
  return (
    <form
      // 아직 인증 기능이 없으므로 제출해도 페이지가 새로고침되지 않게만 한다
      onSubmit={(e) => e.preventDefault()}
      className="flex flex-col gap-3.5 rounded-[16px] bg-[var(--surface)] p-5 shadow-[var(--shadow-card)]"
    >
      {children}
      <SaveButton label={submitLabel} />
    </form>
  );
}
