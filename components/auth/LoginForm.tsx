"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Toast from "@/components/common/Toast";
import { signIn } from "@/lib/sign-in";
import { signInWithKakao } from "@/lib/sign-in-with-kakao";
import AuthForm from "./AuthForm";
import AuthInput from "./AuthInput";
import KakaoLoginButton from "./KakaoLoginButton";
import { useAuthSubmit } from "./useAuthSubmit";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { isPending, toast, closeToast, submit } = useAuthSubmit();

  const isFilled = Boolean(email.trim() && password);

  const handleSubmit = async () => {
    if (!isFilled) return;

    const isSuccess = await submit(() => signIn(email, password));
    if (!isSuccess) return;

    // 이동한 뒤에도 페이지 상태가 유지되므로 입력한 정보를 비워둔다
    setEmail("");
    setPassword("");
    router.push("/");
  };

  return (
    <>
      {toast && (
        <Toast key={toast.id} message={toast.message} onClose={closeToast} />
      )}
      <AuthForm
        submitLabel={isPending ? "로그인하는 중…" : "로그인"}
        disabled={!isFilled || isPending}
        onSubmit={handleSubmit}
        footer={
          <KakaoLoginButton
            disabled={isPending}
            onClick={() => submit(signInWithKakao)}
          />
        }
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
          autoComplete="current-password"
          placeholder="비밀번호를 입력해 주세요"
          value={password}
          onValueChange={setPassword}
        />
      </AuthForm>
    </>
  );
}
