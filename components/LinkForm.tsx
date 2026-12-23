"use client";

import type { FormEvent } from "react";
import FolderSelect from "./FolderSelect";
import { useFolders } from "./FoldersProvider";
import LinkInput from "./LinkInput";
import SaveButton from "./SaveButton";

export default function LinkForm() {
  const { folders } = useFolders();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: 링크 저장 기능 구현 시 연결
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 rounded-[16px] bg-[var(--surface)] p-5 shadow-[var(--shadow-card)]">
      <LinkInput />
      <FolderSelect folders={folders} />
      <SaveButton />
    </form>
  );
}
