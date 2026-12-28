"use client";

import { useId, useRef, useState } from "react";
import type { FormEvent } from "react";
import CancelButton from "@/components/common/CancelButton";
import { FIELD_CLASS, LABEL_CLASS } from "@/components/common/fieldStyles";
import Modal from "@/components/common/Modal";
import SaveButton from "@/components/common/SaveButton";

type Props = {
  title: string;
  initialName?: string;
  onSave: (name: string) => void | Promise<void>;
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
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState("");
  const errorId = useId();
  const trimmedName = name.trim();

  const close = () => dialogRef.current?.close();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // 저장이 끝나기 전에 다시 제출되면 폴더가 여러 개 추가되므로 막는다
    if (!trimmedName || isPending) return;

    setIsPending(true);
    setError("");
    try {
      await onSave(trimmedName);
      close();
    } catch {
      setError("폴더를 저장하지 못했어요. 다시 시도해 주세요.");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <Modal dialogRef={dialogRef} title={title} onClose={onClose}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <label className={LABEL_CLASS}>
          폴더 이름
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onFocus={(e) => e.target.select()}
            required
            autoComplete="off"
            placeholder="폴더 이름을 입력하세요"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            className={FIELD_CLASS}
          />
          {error && (
            <span
              id={errorId}
              role="alert"
              className="font-normal text-[var(--error)]"
            >
              {error}
            </span>
          )}
        </label>
        <div className="grid grid-cols-2 gap-3">
          <CancelButton onClick={close} />
          <SaveButton
            label={isPending ? "저장하는 중…" : "저장"}
            disabled={!trimmedName || isPending}
          />
        </div>
      </form>
    </Modal>
  );
}
