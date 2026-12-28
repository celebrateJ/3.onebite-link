"use client";

import { useEffect, useId } from "react";
import type { ReactNode, RefObject } from "react";

type Props = {
  // 닫을 때는 ref의 close()를 호출한다. 그래야 포커스가 모달을 연 버튼으로 돌아간다
  dialogRef: RefObject<HTMLDialogElement | null>;
  title: string;
  onClose: () => void;
  children: ReactNode;
};

export default function Modal({
  dialogRef,
  title,
  onClose,
  children,
}: Props) {
  const titleId = useId();

  useEffect(() => {
    dialogRef.current?.showModal();
  }, [dialogRef]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby={titleId}
      className="m-auto w-[calc(100%-40px)] max-w-[400px] rounded-[16px] bg-[var(--surface)] p-5 text-[var(--text)] shadow-[var(--shadow-card-hover)] backdrop:bg-[var(--backdrop)]"
    >
      <h2 id={titleId} className="mb-5 text-[20px] leading-[1.4] font-bold">
        {title}
      </h2>
      {children}
    </dialog>
  );
}
