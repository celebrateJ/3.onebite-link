"use client";

import { useState } from "react";
import type { Folder } from "@/lib/bookmarks";
import DeleteFolderModal from "./DeleteFolderModal";

type Props = {
  folder: Folder;
  isActive: boolean;
};

export default function DeleteFolderButton({ folder, isActive }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label={`${folder.name} 폴더 삭제`}
        className="folder-delete absolute top-1/2 right-1.5 -translate-y-1/2 cursor-pointer rounded-[8px] p-1.5 text-[var(--text-sub)]"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4"
        >
          <path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1L5 6M10 11v6M14 11v6" />
        </svg>
      </button>
      {isOpen && (
        <DeleteFolderModal
          folder={folder}
          isActive={isActive}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
