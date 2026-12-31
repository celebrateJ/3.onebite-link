import type { Metadata } from "next";
import { Suspense } from "react";
import LinkForm from "@/components/link/LinkForm";

export const metadata: Metadata = {
  title: "새 링크",
  description: "저장하고 싶은 링크를 폴더에 추가하세요.",
};

export default function NewLinkPage() {
  return (
    <>
      <h1 className="mb-7 text-[26px] leading-[1.3] font-bold">새 링크</h1>
      <Suspense>
        <LinkForm />
      </Suspense>
    </>
  );
}
