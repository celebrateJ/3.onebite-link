"use client";

import { createContext, use, useState } from "react";
import type { ReactNode } from "react";
import type { Bookmark } from "@/lib/bookmarks";

type BookmarksContextValue = {
  bookmarks: Bookmark[];
  addBookmark: (bookmark: Omit<Bookmark, "id">) => void;
  updateBookmark: (
    id: string,
    changes: Partial<Omit<Bookmark, "id">>,
  ) => void;
  deleteBookmark: (id: string) => void;
};

const BookmarksContext = createContext<BookmarksContextValue | null>(null);

type Props = {
  initialBookmarks: Bookmark[];
  children: ReactNode;
};

export default function BookmarksProvider({
  initialBookmarks,
  children,
}: Props) {
  const [bookmarks, setBookmarks] = useState(initialBookmarks);

  // TODO: 백엔드 연동 시 저장·수정·삭제 요청으로 교체 (지금은 새로고침하면 초기화된다)
  const addBookmark = (bookmark: Omit<Bookmark, "id">) => {
    const newBookmark = { ...bookmark, id: crypto.randomUUID() };
    setBookmarks((prev) => [newBookmark, ...prev]);
  };

  const updateBookmark: BookmarksContextValue["updateBookmark"] = (
    id,
    changes,
  ) => {
    setBookmarks((prev) =>
      prev.map((bookmark) =>
        bookmark.id === id ? { ...bookmark, ...changes } : bookmark,
      ),
    );
  };

  const deleteBookmark = (id: string) => {
    setBookmarks((prev) => prev.filter((bookmark) => bookmark.id !== id));
  };

  return (
    <BookmarksContext
      value={{ bookmarks, addBookmark, updateBookmark, deleteBookmark }}
    >
      {children}
    </BookmarksContext>
  );
}

export function useBookmarks() {
  const context = use(BookmarksContext);
  if (!context) {
    throw new Error("useBookmarks는 BookmarksProvider 안에서 사용해야 합니다.");
  }
  return context;
}
