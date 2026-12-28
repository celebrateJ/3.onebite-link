"use client";

export const TRASH_ICON =
  "M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1L5 6M10 11v6M14 11v6";

export const PENCIL_ICON =
  "M17 3a2.83 2.83 0 0 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3ZM14.5 5.5l4 4";

type Props = {
  label: string;
  // 24x24 viewBox 기준 아이콘 path
  iconPath: string;
  variant: "edit" | "delete";
  onClick: () => void;
  className?: string;
};

export default function IconActionButton({
  label,
  iconPath,
  variant,
  onClick,
  className = "",
}: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`icon-action icon-action-${variant} cursor-pointer rounded-[8px] p-1.5 text-[var(--text-sub)] ${className}`}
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
