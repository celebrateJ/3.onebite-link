import Link from "next/link";

type Props = {
  label: string;
  href: string;
  isActive: boolean;
};

export default function SidebarItem({ label, href, isActive }: Props) {
  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={`item-hover shrink-0 rounded-[12px] px-3.5 py-2.5 text-[14px] leading-[1.4] font-bold ${
        isActive
          ? "bg-[var(--hover-bg)] text-[var(--accent-strong)]"
          : "text-[var(--text-sub)]"
      }`}
    >
      {label}
    </Link>
  );
}
