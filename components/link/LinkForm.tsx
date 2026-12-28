"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { createLink } from "@/app/actions/links";
import { fetchOpenGraph, getLinkErrorMessage } from "@/lib/fetch-open-graph";
import FolderSelect from "@/components/folder/FolderSelect";
import { useFolders } from "@/components/folder/FoldersProvider";
import LinkInput from "./LinkInput";
import SaveButton from "@/components/common/SaveButton";

export default function LinkForm() {
  const { folders } = useFolders();
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);
  // 상태는 다시 렌더링된 뒤에야 바뀌므로, 그 전의 연속 클릭까지 막으려면 ref가 필요하다
  const isSubmittingRef = useRef(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // 저장이 끝나기 전에 다시 제출되면 링크가 여러 개 추가되므로 막는다
    if (isSubmittingRef.current) return;
    isSubmittingRef.current = true;

    const form = e.currentTarget;
    const formData = new FormData(form);
    const url = String(formData.get("url")).trim();
    const folderId = String(formData.get("folderId"));

    setIsPending(true);
    setError("");
    try {
      const openGraph = await fetchOpenGraph(url);
      await createLink({ ...openGraph, folderId });
      // 이동한 뒤에도 페이지 상태가 유지되므로 다음 입력을 위해 비워둔다
      form.reset();
      router.push(`/folder/${encodeURIComponent(folderId)}`);
    } catch (error) {
      setError(getLinkErrorMessage(error));
    } finally {
      isSubmittingRef.current = false;
      setIsPending(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3.5 rounded-[16px] bg-[var(--surface)] p-5 shadow-[var(--shadow-card)]"
    >
      <LinkInput error={error} />
      <FolderSelect folders={folders} />
      <SaveButton
        label={isPending ? "저장하는 중…" : "확인"}
        disabled={isPending}
      />
    </form>
  );
}
