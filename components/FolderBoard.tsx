"use client";

import type { Bookmark } from "@/lib/bookmarks";
import BookmarkBoard from "./BookmarkBoard";
import { useFolders } from "./FoldersProvider";

type Props = {
  id: string;
  bookmarks: Bookmark[];
};

// 폴더 추가·삭제는 서버가 모르므로 클라이언트 상태에서 폴더를 찾는다
export default function FolderBoard({ id, bookmarks }: Props) {
  const { folders } = useFolders();
  const folder = folders.find((folder) => folder.id === id);

  if (!folder) {
    return (
      <p className="py-20 text-center text-[var(--text-sub)]">
        폴더를 찾을 수 없어요.
      </p>
    );
  }

  return <BookmarkBoard title={folder.name} bookmarks={bookmarks} />;
}
