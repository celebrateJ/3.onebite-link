import type { Metadata } from "next";
import AuthForm from "@/components/auth/AuthForm";
import AuthInput from "@/components/auth/AuthInput";
import AuthLink from "@/components/auth/AuthLink";

export const metadata: Metadata = {
  title: "로그인 | 한입 링크",
};

export default function LoginPage() {
  return (
    <>
      <h1 className="sr-only">로그인</h1>
      <AuthForm submitLabel="로그인">
        <AuthInput
          label="이메일"
          type="email"
          autoComplete="email"
          placeholder="example@email.com"
        />
        <AuthInput
          label="비밀번호"
          type="password"
          autoComplete="current-password"
          placeholder="비밀번호를 입력해 주세요"
        />
      </AuthForm>
      <AuthLink
        message="아직 계정이 없으신가요?"
        href="/signup"
        label="회원가입"
      />
    </>
  );
}
