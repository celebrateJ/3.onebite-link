"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { useFolders } from "./FoldersProvider";
import SaveButton from "./SaveButton";

export default function NewFolderModal({ onClose }: { onClose: () => void }) {
  const { addFolder } = useFolders();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState("");
  const trimmedName = name.trim();

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  // 네이티브 close를 거쳐야 포커스가 새 폴더 버튼으로 돌아간다
  const close = () => dialogRef.current?.close();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!trimmedName) return;

    addFolder(trimmedName);
    close();
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="new-folder-title"
      className="m-auto w-[calc(100%-40px)] max-w-[400px] rounded-[16px] bg-[var(--surface)] p-5 text-[var(--text)] shadow-[var(--shadow-card-hover)] backdrop:bg-[var(--backdrop)]"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <h2
          id="new-folder-title"
          className="text-[20px] leading-[1.4] font-bold"
        >
          새 폴더
        </h2>
        <label className="flex flex-col gap-2 text-[13px] leading-[1.4] font-bold">
          폴더 이름
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            autoComplete="off"
            placeholder="폴더 이름을 입력하세요"
            className="field w-full rounded-[10px] border border-[var(--border)] bg-[var(--surface)] px-3.5 py-3 text-[16px] leading-[1.6] font-normal outline-none placeholder:text-[var(--placeholder)]"
          />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={close}
            className="button-secondary-hover cursor-pointer rounded-[12px] bg-[var(--hover-bg)] px-6 py-3.5 text-[16px] font-bold text-[var(--accent-strong)]"
          >
            취소
          </button>
          <SaveButton disabled={!trimmedName} />
        </div>
      </form>
    </dialog>
  );
}
