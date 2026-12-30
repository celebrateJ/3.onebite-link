"use client";

import { useState } from "react";
import Toast from "@/components/common/Toast";
import { sendResetEmail } from "@/lib/reset-password";
import AuthForm from "./AuthForm";
import AuthInput from "./AuthInput";
import { useAuthSubmit } from "./useAuthSubmit";

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [isSent, setIsSent] = useState(false);
  const { isPending, toast, closeToast, submit } = useAuthSubmit();

  const isFilled = Boolean(email.trim());

  const handleSubmit = async () => {
    if (!isFilled) return;

    setIsSent(false);
    setIsSent(await submit(() => sendResetEmail(email)));
  };

  return (
    <>
      {toast && (
        <Toast key={toast.id} message={toast.message} onClose={closeToast} />
      )}
      <AuthForm
        submitLabel={isPending ? "보내는 중…" : "비밀번호 리셋 링크 발송"}
        disabled={!isFilled || isPending}
        onSubmit={handleSubmit}
      >
        <AuthInput
          label="이메일"
          type="email"
          autoComplete="email"
          placeholder="가입한 이메일을 입력해 주세요"
          value={email}
          onValueChange={setEmail}
        />
        {/* 가입되지 않은 이메일이어도 Supabase는 성공으로 응답한다 */}
        {isSent && (
          <p
            role="status"
            className="text-[13px] leading-[1.4] text-[var(--accent-strong)]"
          >
            가입된 이메일이라면 비밀번호 리셋 링크가 도착해요. 지금 사용 중인
            브라우저에서 링크를 열어 주세요.
          </p>
        )}
      </AuthForm>
    </>
  );
}
