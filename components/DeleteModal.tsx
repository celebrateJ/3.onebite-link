"use client";

import { useRef } from "react";
import type { ReactNode } from "react";
import CancelButton from "./CancelButton";
import Modal from "./Modal";

type Props = {
  title: string;
  children: ReactNode;
  onDelete: () => void;
  onClose: () => void;
};

// 폴더와 링크 삭제에서 함께 쓰는 확인 모달
export default function DeleteModal({
  title,
  children,
  onDelete,
  onClose,
}: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const close = () => dialogRef.current?.close();

  const handleDelete = () => {
    close();
    onDelete();
  };

  return (
    <Modal dialogRef={dialogRef} title={title} onClose={onClose}>
      <p className="mb-5 break-words">{children}</p>
      <div className="grid grid-cols-2 gap-3">
        <CancelButton onClick={close} />
        <button
          type="button"
          onClick={handleDelete}
          className="button-danger-hover cursor-pointer rounded-[12px] bg-[var(--error)] px-6 py-3.5 text-[16px] font-bold text-white"
        >
          삭제
        </button>
      </div>
    </Modal>
  );
}
