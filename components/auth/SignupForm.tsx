"use client";

import { useState } from "react";
import { signUp } from "@/lib/sign-up";
import Toast from "@/components/common/Toast";
import AuthForm from "./AuthForm";
import AuthInput from "./AuthInput";
import { useAuthSubmit } from "./useAuthSubmit";

export default function SignupForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const { isPending, toast, showToast, closeToast, submit } = useAuthSubmit();

  const isFilled = Boolean(email.trim() && password && passwordConfirm);

  const handleSubmit = async () => {
    if (!isFilled) return;
    if (password !== passwordConfirm) {
      showToast("비밀번호가 일치하지 않아요.");
      return;
    }

    const isSuccess = await submit(() => signUp(email, password));
    if (!isSuccess) return;

    // 뒤로 가기로 돌아왔을 때 남아 있지 않도록 입력한 정보를 비워둔다
    setEmail("");
    setPassword("");
    setPasswordConfirm("");
    // 이전 계정의 데이터가 남아 있을 수 있으므로 페이지를 새로 불러온다
    window.location.replace("/");
  };

  return (
    <>
      {toast && (
        <Toast key={toast.id} message={toast.message} onClose={closeToast} />
      )}
      <AuthForm
        submitLabel={isPending ? "가입하는 중…" : "회원가입"}
        disabled={!isFilled || isPending}
        onSubmit={handleSubmit}
      >
        <AuthInput
          label="이메일"
          type="email"
          autoComplete="email"
          placeholder="example@email.com"
          value={email}
          onValueChange={setEmail}
        />
        <AuthInput
          label="비밀번호"
          type="password"
          autoComplete="new-password"
          placeholder="비밀번호를 입력해 주세요"
          value={password}
          onValueChange={setPassword}
        />
        <AuthInput
          label="비밀번호 확인"
          type="password"
          autoComplete="new-password"
          placeholder="비밀번호를 한 번 더 입력해 주세요"
          value={passwordConfirm}
          onValueChange={setPasswordConfirm}
        />
      </AuthForm>
    </>
  );
}
