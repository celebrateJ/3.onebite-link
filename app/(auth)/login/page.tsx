import type { Metadata } from "next";
import { Suspense } from "react";
import AuthLink from "@/components/auth/AuthLink";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "로그인",
  description: "한입 링크에 로그인하고 모아 둔 링크를 확인하세요.",
};

type Props = PageProps<"/login">;

export default function LoginPage({ searchParams }: Props) {
  return (
    <>
      <h1 className="sr-only">로그인</h1>
      <Suspense>
        <KakaoErrorMessage searchParams={searchParams} />
      </Suspense>
      <LoginForm />
      <AuthLink
        message="비밀번호를 잊으셨나요?"
        href="/forgot-password"
        label="비밀번호 찾기"
      />
      <AuthLink
        message="아직 계정이 없으신가요?"
        href="/signup"
        label="회원가입"
      />
    </>
  );
}

// 카카오 로그인에 실패해서 돌아온 경우에만 보여준다
async function KakaoErrorMessage({
  searchParams,
}: Pick<Props, "searchParams">) {
  if ((await searchParams).error !== "kakao") return null;

  return (
    <p
      role="alert"
      className="mb-5 text-center text-[13px] leading-[1.4] text-[var(--error)]"
    >
      카카오로 로그인하지 못했어요. 다시 시도해 주세요.
    </p>
  );
}
