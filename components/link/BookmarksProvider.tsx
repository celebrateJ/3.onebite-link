"use client";

import { createContext, use, useState } from "react";
import type { ReactNode } from "react";
import type { Bookmark } from "@/lib/bookmarks";

type BookmarkChanges = Partial<Omit<Bookmark, "id">>;

type BookmarksContextValue = {
  bookmarksPromise: Promise<Bookmark[]>;
  // 화면에서 수정한 내용. 삭제한 링크는 null로 표시한다
  localChanges: Record<string, BookmarkChanges | null>;
  updateBookmark: (id: string, changes: BookmarkChanges) => void;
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
  // TODO: 백엔드 연동 시 수정·삭제 요청으로 교체 (지금은 새로고침하면 초기화된다)
  const [localChanges, setLocalChanges] = useState<
    BookmarksContextValue["localChanges"]
  >({});

  const updateBookmark = (id: string, changes: BookmarkChanges) => {
    setLocalChanges((prev) => ({ ...prev, [id]: { ...prev[id], ...changes } }));
  };

  const deleteBookmark = (id: string) => {
    setLocalChanges((prev) => ({ ...prev, [id]: null }));
  };

  return (
    <BookmarksContext
      value={{ bookmarksPromise, localChanges, updateBookmark, deleteBookmark }}
    >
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

  const { bookmarksPromise, localChanges, updateBookmark, deleteBookmark } =
    context;
  const bookmarks = use(bookmarksPromise)
    .filter(({ id }) => localChanges[id] !== null)
    .map((bookmark) => ({ ...bookmark, ...localChanges[bookmark.id] }));

  return { bookmarks, updateBookmark, deleteBookmark };
}
