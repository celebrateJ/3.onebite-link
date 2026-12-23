import type { Bookmark } from "@/lib/bookmarks";
import LinkGrid from "./LinkGrid";

type Props = {
  title: string;
  bookmarks: Bookmark[];
};

export default function BookmarkBoard({ title, bookmarks }: Props) {
  return (
    <>
      <h1 className="mb-4 text-lg font-semibold">
        {title}
        <span className="ml-2 text-sm font-normal text-foreground/60">
          {bookmarks.length}개
        </span>
      </h1>
      <LinkGrid bookmarks={bookmarks} />
    </>
  );
}
