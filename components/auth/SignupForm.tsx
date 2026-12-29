"use client";

import { useRouter } from "next/navigation";
import { useCallback, useRef, useState } from "react";
import { signUp } from "@/lib/sign-up";
import Toast from "@/components/common/Toast";
import AuthForm from "./AuthForm";
import AuthInput from "./AuthInput";

export default function SignupForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [isPending, setIsPending] = useState(false);
  // 상태는 다시 렌더링된 뒤에야 바뀌므로, 그 전의 연속 클릭까지 막으려면 ref가 필요하다
  const isSubmittingRef = useRef(false);
  // 같은 메시지가 이어져도 토스트가 새로 뜨도록 id를 함께 둔다
  const [toast, setToast] = useState<{ id: number; message: string }>();

  const closeToast = useCallback(() => setToast(undefined), []);
  const showToast = (message: string) =>
    setToast((prev) => ({ id: (prev?.id ?? 0) + 1, message }));

  const isFilled = Boolean(email.trim() && password && passwordConfirm);

  const handleSubmit = async () => {
    if (!isFilled || isSubmittingRef.current) return;
    if (password !== passwordConfirm) {
      showToast("비밀번호가 일치하지 않아요.");
      return;
    }

    isSubmittingRef.current = true;
    setIsPending(true);
    closeToast();
    try {
      const { error } = await signUp(email, password);
      if (error) {
        showToast(error);
        return;
      }
      // 이동한 뒤에도 페이지 상태가 유지되므로 입력한 정보를 비워둔다
      setEmail("");
      setPassword("");
      setPasswordConfirm("");
      router.push("/");
    } catch {
      showToast("회원가입하지 못했어요. 잠시 후 다시 시도해 주세요.");
    } finally {
      isSubmittingRef.current = false;
      setIsPending(false);
    }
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
