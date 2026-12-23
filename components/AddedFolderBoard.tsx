"use client";

import BookmarkBoard from "./BookmarkBoard";
import { useFolders } from "./FoldersProvider";

// 화면에서 추가한 폴더는 서버가 모르므로 클라이언트 상태에서 찾는다
export default function AddedFolderBoard({ id }: { id: string }) {
  const { folders } = useFolders();
  const folder = folders.find((folder) => folder.id === id);

  if (!folder) {
    return (
      <p className="py-20 text-center text-[var(--text-sub)]">
        폴더를 찾을 수 없어요.
      </p>
    );
  }

  return <BookmarkBoard title={folder.name} bookmarks={[]} />;
}
