import type { Metadata } from "next";
import AuthForm from "@/components/auth/AuthForm";
import AuthInput from "@/components/auth/AuthInput";
import AuthLink from "@/components/auth/AuthLink";

export const metadata: Metadata = {
  title: "회원가입 | 한입 링크",
};

export default function SignupPage() {
  return (
    <>
      <h1 className="sr-only">회원가입</h1>
      <AuthForm submitLabel="회원가입">
        <AuthInput
          label="이메일"
          type="email"
          autoComplete="email"
          placeholder="example@email.com"
        />
        <AuthInput
          label="비밀번호"
          type="password"
          autoComplete="new-password"
          placeholder="비밀번호를 입력해 주세요"
        />
        <AuthInput
          label="비밀번호 확인"
          type="password"
          autoComplete="new-password"
          placeholder="비밀번호를 한 번 더 입력해 주세요"
        />
      </AuthForm>
      <AuthLink message="이미 계정이 있으신가요?" href="/login" label="로그인" />
    </>
  );
}
