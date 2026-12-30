"use client";

import type { ReactNode } from "react";
import SaveButton from "@/components/common/SaveButton";

type Props = {
  submitLabel: string;
  disabled?: boolean;
  onSubmit: () => void;
  children: ReactNode;
  // 제출 버튼 아래에 보여줄 내용
  footer?: ReactNode;
};

export default function AuthForm({
  submitLabel,
  disabled,
  onSubmit,
  children,
  footer,
}: Props) {
  return (
    <form
      // 브라우저 기본 안내 대신 한국어 메시지를 보여주기 위해 기본 검사를 끈다
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="flex flex-col gap-3.5 rounded-[16px] bg-[var(--surface)] p-5 shadow-[var(--shadow-card)]"
    >
      {children}
      <SaveButton label={submitLabel} disabled={disabled} />
      {footer}
    </form>
  );
}
