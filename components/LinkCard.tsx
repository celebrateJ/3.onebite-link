import type { Bookmark } from "@/lib/bookmarks";
import Thumbnail from "./Thumbnail";

export default function LinkCard({ bookmark }: { bookmark: Bookmark }) {
  const { title, description, url, thumbnail } = bookmark;
  const hostname = new URL(url).hostname.replace(/^www\./, "");

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="card-hover flex h-full flex-col overflow-hidden rounded-[16px] bg-[var(--surface)]"
    >
      {thumbnail && <Thumbnail src={thumbnail} />}
      <div className="flex flex-1 flex-col gap-1.5 p-5">
        <h2 className="truncate text-[20px] leading-[1.4] font-bold">{title}</h2>
        {description && <p className="line-clamp-2">{description}</p>}
        <div className="mt-auto flex pt-2">
          <span className="truncate rounded-[8px] bg-[var(--hover-bg)] px-2.5 py-1 text-[13px] leading-[1.4] font-bold text-[var(--accent-strong)]">
            {hostname}
          </span>
        </div>
      </div>
    </a>
  );
}
