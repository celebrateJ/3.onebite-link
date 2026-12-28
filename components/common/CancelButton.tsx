"use client";

export default function CancelButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="button-secondary-hover cursor-pointer rounded-[12px] bg-[var(--hover-bg)] px-6 py-3.5 text-[16px] font-bold text-[var(--accent-strong)]"
    >
      취소
    </button>
  );
}
