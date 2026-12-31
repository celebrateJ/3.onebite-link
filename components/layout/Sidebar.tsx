import Link from "next/link";
import type { Folder } from "@/lib/bookmarks";
import LogoutButton from "@/components/auth/LogoutButton";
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
    <aside className="shrink-0 border-b border-[var(--border)] bg-[var(--surface)] md:w-56 md:border-r md:border-b-0">
      {/* 넓은 화면에서는 헤더(56px)를 뺀 화면 높이를 채워 로그아웃 버튼과 개인정보 처리방침 링크를 맨 아래에 둔다 */}
      <div className="flex gap-1 p-3 md:sticky md:top-14 md:h-[calc(100dvh-56px)] md:flex-col md:pt-9">
        <nav
          aria-label="폴더"
          className="flex min-h-0 min-w-0 flex-1 gap-1 overflow-x-auto md:flex-col md:overflow-y-auto"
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
        <div className="shrink-0">
          <LogoutButton />
          <div className="sidebar-item">
            <Link
              href="/privacy"
              className="sidebar-link block rounded-[12px] px-3.5 py-2.5 text-[13px] leading-[1.4] text-[var(--text-sub)]"
            >
              개인정보 처리방침
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
}
