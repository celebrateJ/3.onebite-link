import type { Metadata } from "next";
import { Suspense } from "react";
import AuthLink from "@/components/auth/AuthLink";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "비밀번호 찾기",
  description: "가입한 이메일로 비밀번호 재설정 링크를 받으세요.",
};

type Props = PageProps<"/forgot-password">;

export default function ForgotPasswordPage({ searchParams }: Props) {
  return (
    <>
      <h1 className="sr-only">비밀번호 찾기</h1>
      <Suspense>
        <InvalidLinkMessage searchParams={searchParams} />
      </Suspense>
      <ForgotPasswordForm />
      <AuthLink
        message="비밀번호가 기억나셨나요?"
        href="/login"
        label="로그인"
      />
    </>
  );
}

// 사용할 수 없는 리셋 링크를 눌러서 돌아온 경우에만 보여준다
async function InvalidLinkMessage({
  searchParams,
}: Pick<Props, "searchParams">) {
  if ((await searchParams).error !== "invalid-link") return null;

  return (
    <p
      role="alert"
      className="mb-5 text-center text-[13px] leading-[1.4] text-[var(--error)]"
    >
      링크가 만료됐거나 사용할 수 없어요.
      <br />
      메일을 요청한 브라우저에서 가장 최근 링크를 열어 주세요.
    </p>
  );
}
