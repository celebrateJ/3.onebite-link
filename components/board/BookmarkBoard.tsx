import type { Bookmark } from "@/lib/bookmarks";
import LinkGrid from "@/components/link/LinkGrid";

type Props = {
  title: string;
  bookmarks: Bookmark[];
};

export default function BookmarkBoard({ title, bookmarks }: Props) {
  return (
    <>
      <h1 className="mb-7 flex items-center gap-2.5 text-[26px] leading-[1.3] font-bold">
        {title}
        <span className="shrink-0 rounded-[8px] bg-[var(--hover-bg)] px-2.5 py-1 text-[13px] leading-[1.4] font-bold text-[var(--accent-strong)]">
          {bookmarks.length}개
        </span>
      </h1>
      <LinkGrid bookmarks={bookmarks} />
    </>
  );
}
