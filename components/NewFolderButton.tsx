"use client";

import { useState } from "react";
import { createFolder } from "@/app/actions/folders";
import FolderNameModal from "./FolderNameModal";

export default function NewFolderButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="button-secondary-hover cursor-pointer rounded-[12px] bg-[var(--hover-bg)] px-4 py-2 text-[14px] leading-[1.4] font-bold text-[var(--accent-strong)]"
      >
        + 새 폴더
      </button>
      {isOpen && (
        <FolderNameModal
          title="새 폴더"
          onSave={createFolder}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
