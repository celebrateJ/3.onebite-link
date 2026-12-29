"use client";

import type { ReactNode } from "react";
import SaveButton from "@/components/common/SaveButton";

type Props = {
  submitLabel: string;
  disabled?: boolean;
  // 로그인은 아직 기능이 없어 전달하지 않는다. 이때는 제출해도 새로고침만 막는다
  onSubmit?: () => void;
  children: ReactNode;
};

export default function AuthForm({
  submitLabel,
  disabled,
  onSubmit,
  children,
}: Props) {
  return (
    <form
      // 브라우저 기본 안내 대신 한국어 메시지를 보여주기 위해, 직접 처리하는 폼은 기본 검사를 끈다
      noValidate={Boolean(onSubmit)}
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.();
      }}
      className="flex flex-col gap-3.5 rounded-[16px] bg-[var(--surface)] p-5 shadow-[var(--shadow-card)]"
    >
      {children}
      <SaveButton label={submitLabel} disabled={disabled} />
    </form>
  );
}
