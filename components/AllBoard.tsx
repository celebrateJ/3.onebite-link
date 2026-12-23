"use client";

import BookmarkBoard from "./BookmarkBoard";
import { useBookmarks } from "./BookmarksProvider";

export default function AllBoard() {
  return <BookmarkBoard title="All" bookmarks={useBookmarks().bookmarks} />;
}
