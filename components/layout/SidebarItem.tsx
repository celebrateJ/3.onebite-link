import Link from "next/link";
import type { Folder } from "@/lib/bookmarks";
import DeleteFolderButton from "@/components/folder/DeleteFolderButton";
import EditFolderButton from "@/components/folder/EditFolderButton";

type Props = {
  label: string;
  href: string;
  isActive: boolean;
  // 수정·삭제할 수 있는 폴더 항목에만 전달한다
  folder?: Folder;
};

export default function SidebarItem({ label, href, isActive, folder }: Props) {
  return (
    <div className="sidebar-item relative shrink-0">
      <Link
        href={href}
        aria-current={isActive ? "page" : undefined}
        className={`sidebar-link block rounded-[12px] py-2.5 pl-3.5 text-[14px] leading-[1.4] font-bold ${
          folder ? "pr-[68px]" : "pr-3.5"
        } ${
          isActive
            ? "bg-[var(--hover-bg)] text-[var(--accent-strong)]"
            : "text-[var(--text-sub)]"
        }`}
      >
        {label}
      </Link>
      {folder && (
        <div className="absolute inset-y-0 right-1.5 flex items-center">
          <EditFolderButton folder={folder} />
          <DeleteFolderButton folder={folder} isActive={isActive} />
        </div>
      )}
    </div>
  );
}
