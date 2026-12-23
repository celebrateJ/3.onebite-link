"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import CancelButton from "./CancelButton";
import { useFolders } from "./FoldersProvider";
import Modal from "./Modal";
import SaveButton from "./SaveButton";

export default function NewFolderModal({ onClose }: { onClose: () => void }) {
  const { addFolder } = useFolders();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState("");
  const trimmedName = name.trim();

  const close = () => dialogRef.current?.close();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!trimmedName) return;

    addFolder(trimmedName);
    close();
  };

  return (
    <Modal dialogRef={dialogRef} title="새 폴더" onClose={onClose}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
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
          <CancelButton onClick={close} />
          <SaveButton disabled={!trimmedName} />
        </div>
      </form>
    </Modal>
  );
}
