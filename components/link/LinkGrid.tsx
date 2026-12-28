import type { Bookmark } from "@/lib/bookmarks";
import LinkCard from "./LinkCard";

export default function LinkGrid({ bookmarks }: { bookmarks: Bookmark[] }) {
  if (bookmarks.length === 0) {
    return (
      <p className="py-20 text-center text-[var(--text-sub)]">
        아직 등록된 링크가 없어요.
      </p>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
      {bookmarks.map((bookmark) => (
        <li key={bookmark.id}>
          <LinkCard bookmark={bookmark} />
        </li>
      ))}
    </ul>
  );
}
