"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import CancelButton from "./CancelButton";
import Modal from "./Modal";
import SaveButton from "./SaveButton";

type Props = {
  title: string;
  initialName?: string;
  onSave: (name: string) => void;
  onClose: () => void;
};

// 폴더 추가와 수정에서 함께 쓰는 이름 입력 모달
export default function FolderNameModal({
  title,
  initialName = "",
  onSave,
  onClose,
}: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState(initialName);
  const trimmedName = name.trim();

  const close = () => dialogRef.current?.close();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!trimmedName) return;

    onSave(trimmedName);
    close();
  };

  return (
    <Modal dialogRef={dialogRef} title={title} onClose={onClose}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <label className="flex flex-col gap-2 text-[13px] leading-[1.4] font-bold">
          폴더 이름
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onFocus={(e) => e.target.select()}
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
