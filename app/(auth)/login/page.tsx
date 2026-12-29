import type { Metadata } from "next";
import AuthLink from "@/components/auth/AuthLink";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "로그인 | 한입 링크",
};

export default function LoginPage() {
  return (
    <>
      <h1 className="sr-only">로그인</h1>
      <LoginForm />
      <AuthLink
        message="아직 계정이 없으신가요?"
        href="/signup"
        label="회원가입"
      />
    </>
  );
}
