"use client";

import BookmarkBoard from "./BookmarkBoard";
import { useBookmarks } from "@/components/link/BookmarksProvider";

export default function AllBoard() {
  return <BookmarkBoard title="All" bookmarks={useBookmarks().bookmarks} />;
}
