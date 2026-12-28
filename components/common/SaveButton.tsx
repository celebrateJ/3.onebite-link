type Props = {
  label?: string;
  disabled?: boolean;
};

export default function SaveButton({ label = "저장", disabled }: Props) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className="button-hover cursor-pointer rounded-[12px] bg-[var(--accent-strong)] px-6 py-3.5 text-[16px] font-bold text-white disabled:cursor-not-allowed disabled:bg-[var(--disabled-bg)] disabled:text-[var(--text-sub)]"
    >
      {label}
    </button>
  );
}
