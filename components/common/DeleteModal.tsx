"use client";

import { useRef, useState } from "react";
import type { ReactNode } from "react";
import CancelButton from "./CancelButton";
import Modal from "./Modal";

type Props = {
  title: string;
  children: ReactNode;
  onDelete: () => void | Promise<void>;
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
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState("");

  const close = () => dialogRef.current?.close();

  const handleDelete = async () => {
    if (isPending) return;

    setIsPending(true);
    setError("");
    try {
      await onDelete();
      close();
    } catch {
      setError("삭제하지 못했어요. 다시 시도해 주세요.");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <Modal dialogRef={dialogRef} title={title} onClose={onClose}>
      <p className="mb-5 break-words">{children}</p>
      {error && (
        <p role="alert" className="mb-5 text-[14px] text-[var(--error)]">
          {error}
        </p>
      )}
      <div className="grid grid-cols-2 gap-3">
        <CancelButton onClick={close} />
        <button
          type="button"
          onClick={handleDelete}
          disabled={isPending}
          className="button-danger-hover cursor-pointer rounded-[12px] bg-[var(--error)] px-6 py-3.5 text-[16px] font-bold text-white disabled:cursor-not-allowed disabled:bg-[var(--disabled-bg)] disabled:text-[var(--text-sub)]"
        >
          {isPending ? "삭제하는 중…" : "삭제"}
        </button>
      </div>
    </Modal>
  );
}
