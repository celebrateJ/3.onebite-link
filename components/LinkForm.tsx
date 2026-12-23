"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";
import { fetchOpenGraph, getLinkErrorMessage } from "@/lib/fetch-open-graph";
import { useBookmarks } from "./BookmarksProvider";
import FolderSelect from "./FolderSelect";
import { useFolders } from "./FoldersProvider";
import LinkInput from "./LinkInput";
import SaveButton from "./SaveButton";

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
      setError(getLinkErrorMessage(error));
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
