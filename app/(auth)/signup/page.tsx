import type { Metadata } from "next";
import AuthLink from "@/components/auth/AuthLink";
import SignupForm from "@/components/auth/SignupForm";

export const metadata: Metadata = {
  title: "회원가입",
  description: "한입 링크에 가입하고 링크를 폴더별로 정리해 보세요.",
};

export default function SignupPage() {
  return (
    <>
      <h1 className="sr-only">회원가입</h1>
      <SignupForm />
      <AuthLink message="이미 계정이 있으신가요?" href="/login" label="로그인" />
      <AuthLink
        message="개인정보를 어떻게 다루는지 궁금하신가요?"
        href="/privacy"
        label="개인정보 처리방침"
      />
    </>
  );
}
