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
      className={`shrink-0 rounded-lg px-3 py-2 text-sm transition-colors ${
        isActive
          ? "bg-foreground/10 font-semibold"
          : "text-foreground/70 hover:bg-foreground/5"
      }`}
    >
      {label}
    </Link>
  );
}
