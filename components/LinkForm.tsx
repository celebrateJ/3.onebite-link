"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";
import type { OpenGraph } from "@/lib/parse-open-graph";
import { useBookmarks } from "./BookmarksProvider";
import FolderSelect from "./FolderSelect";
import { useFolders } from "./FoldersProvider";
import LinkInput from "./LinkInput";
import SaveButton from "./SaveButton";

const DEFAULT_ERROR = "링크를 저장하지 못했어요. 잠시 후 다시 시도해 주세요.";

// 사용자에게 그대로 보여줄 수 있는 오류
class LinkError extends Error {}

async function fetchOpenGraph(url: string): Promise<OpenGraph> {
  const response = await fetch(`/api/og?${new URLSearchParams({ url })}`);
  if (response.ok) return response.json();

  // 주소는 올바르지만 페이지가 정보를 주지 않으면 도메인을 제목으로 저장한다
  if (response.status === 502) {
    return { title: new URL(url).hostname, description: "", url };
  }

  const { error } = await response.json();
  throw new LinkError(error);
}

export default function LinkForm() {
  const { folders } = useFolders();
  const { addBookmark } = useBookmarks();
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const url = String(formData.get("url")).trim();
    const folderId = String(formData.get("folderId"));

    setIsPending(true);
    setError("");
    try {
      const openGraph = await fetchOpenGraph(url);
      addBookmark({ ...openGraph, folderId });
      // 이동한 뒤에도 페이지 상태가 유지되므로 다음 입력을 위해 비워둔다
      form.reset();
      router.push(`/folder/${encodeURIComponent(folderId)}`);
    } catch (error) {
      setError(error instanceof LinkError ? error.message : DEFAULT_ERROR);
    } finally {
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
