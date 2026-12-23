export default function SaveButton({ disabled }: { disabled?: boolean }) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className="button-hover cursor-pointer rounded-[12px] bg-[var(--accent-strong)] px-6 py-3.5 text-[16px] font-bold text-white disabled:cursor-not-allowed disabled:bg-[var(--disabled-bg)] disabled:text-[var(--text-sub)]"
    >
      저장
    </button>
  );
}
