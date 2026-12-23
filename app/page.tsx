import BookmarkBoard from "@/components/BookmarkBoard";
import { bookmarks } from "@/lib/bookmarks";

export default function Home() {
  return <BookmarkBoard title="All" bookmarks={bookmarks} />;
}
