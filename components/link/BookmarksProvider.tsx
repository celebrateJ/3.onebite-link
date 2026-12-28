"use client";

import { createContext, use, useState } from "react";
import type { ReactNode } from "react";
import type { Bookmark } from "@/lib/bookmarks";

type BookmarksContextValue = {
  bookmarksPromise: Promise<Bookmark[]>;
  // 화면에서 삭제한 링크의 id
  deletedIds: string[];
  deleteBookmark: (id: string) => void;
};

const BookmarksContext = createContext<BookmarksContextValue | null>(null);

type Props = {
  bookmarksPromise: Promise<Bookmark[]>;
  children: ReactNode;
};

export default function BookmarksProvider({
  bookmarksPromise,
  children,
}: Props) {
  // TODO: 백엔드 연동 시 삭제 요청으로 교체 (지금은 새로고침하면 초기화된다)
  const [deletedIds, setDeletedIds] = useState<string[]>([]);

  const deleteBookmark = (id: string) => {
    setDeletedIds((prev) => [...prev, id]);
  };

  return (
    <BookmarksContext value={{ bookmarksPromise, deletedIds, deleteBookmark }}>
      {children}
    </BookmarksContext>
  );
}

// 링크 목록을 불러오는 동안 suspend되므로 Suspense 안에서 사용해야 한다
export function useBookmarks() {
  const context = use(BookmarksContext);
  if (!context) {
    throw new Error("useBookmarks는 BookmarksProvider 안에서 사용해야 합니다.");
  }

  const { bookmarksPromise, deletedIds, deleteBookmark } = context;
  const bookmarks = use(bookmarksPromise).filter(
    ({ id }) => !deletedIds.includes(id),
  );

  return { bookmarks, deleteBookmark };
}
