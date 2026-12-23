import Link from "next/link";
import NewLinkButton from "./NewLinkButton";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center justify-between bg-[var(--surface)] px-5 shadow-[var(--shadow-nav)]">
      <Link href="/" className="text-[20px] font-bold">
        한입 링크
      </Link>
      <NewLinkButton />
    </header>
  );
}
