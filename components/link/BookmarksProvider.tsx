"use client";

import { createContext, use } from "react";
import type { ReactNode } from "react";
import type { Bookmark } from "@/lib/bookmarks";

const BookmarksContext = createContext<Promise<Bookmark[]> | null>(null);

type Props = {
  bookmarksPromise: Promise<Bookmark[]>;
  children: ReactNode;
};

export default function BookmarksProvider({
  bookmarksPromise,
  children,
}: Props) {
  return (
    <BookmarksContext value={bookmarksPromise}>{children}</BookmarksContext>
  );
}

// 링크 목록을 불러오는 동안 suspend되므로 Suspense 안에서 사용해야 한다
export function useBookmarks() {
  const bookmarksPromise = use(BookmarksContext);
  if (!bookmarksPromise) {
    throw new Error("useBookmarks는 BookmarksProvider 안에서 사용해야 합니다.");
  }

  return { bookmarks: use(bookmarksPromise) };
}
