import type { Metadata } from "next";
import AuthLink from "@/components/auth/AuthLink";
import SignupForm from "@/components/auth/SignupForm";

export const metadata: Metadata = {
  title: "회원가입 | 한입 링크",
};

export default function SignupPage() {
  return (
    <>
      <h1 className="sr-only">회원가입</h1>
      <SignupForm />
      <AuthLink message="이미 계정이 있으신가요?" href="/login" label="로그인" />
    </>
  );
}
