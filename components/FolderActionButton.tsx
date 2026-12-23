"use client";

type Props = {
  label: string;
  // 24x24 viewBox 기준 아이콘 path
  iconPath: string;
  variant: "edit" | "delete";
  onClick: () => void;
};

export default function FolderActionButton({
  label,
  iconPath,
  variant,
  onClick,
}: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`folder-action folder-action-${variant} cursor-pointer rounded-[8px] p-1.5 text-[var(--text-sub)]`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-4"
      >
        <path d={iconPath} />
      </svg>
    </button>
  );
}
