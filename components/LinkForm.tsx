"use client";

import type { FormEvent } from "react";
import type { Folder } from "@/lib/bookmarks";
import FolderSelect from "./FolderSelect";
import LinkInput from "./LinkInput";
import SaveButton from "./SaveButton";

export default function LinkForm({ folders }: { folders: Folder[] }) {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: 링크 저장 기능 구현 시 연결
  };

  return (
    <form onSubmit={handleSubmit} className="flex max-w-xl flex-col gap-5">
      <LinkInput />
      <FolderSelect folders={folders} />
      <SaveButton />
    </form>
  );
}
