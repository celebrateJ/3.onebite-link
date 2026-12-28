import type { Folder } from "@/lib/bookmarks";
import SidebarItem from "./SidebarItem";

type Props = {
  folders: Folder[];
  // 이 경로와 일치하는 항목을 선택된 상태로 표시한다
  currentPath?: string;
};

export default function Sidebar({ folders, currentPath }: Props) {
  const items = [
    { label: "All", href: "/", folder: undefined },
    ...folders.map((folder) => ({
      label: folder.name,
      href: `/folder/${encodeURIComponent(folder.id)}`,
      folder,
    })),
  ];

  return (
    <aside className="shrink-0 border-b border-[var(--border)] bg-[var(--surface)] px-3 py-3 md:w-56 md:border-r md:border-b-0 md:pt-9">
      <nav
        aria-label="폴더"
        className="flex gap-1 overflow-x-auto md:sticky md:top-[92px] md:flex-col"
      >
        {items.map(({ label, href, folder }) => (
          <SidebarItem
            key={href}
            label={label}
            href={href}
            isActive={href === currentPath}
            folder={folder}
          />
        ))}
      </nav>
    </aside>
  );
}
