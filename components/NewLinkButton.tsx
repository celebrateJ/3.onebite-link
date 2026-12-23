import Link from "next/link";

export default function NewLinkButton() {
  return (
    <Link
      href="/new"
      className="button-hover rounded-[12px] bg-[var(--accent-strong)] px-4 py-2 text-[14px] leading-[1.4] font-bold text-white"
    >
      + 새 링크
    </Link>
  );
}
