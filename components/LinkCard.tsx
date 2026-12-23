import type { Bookmark } from "@/lib/bookmarks";
import DeleteLinkButton from "./DeleteLinkButton";
import EditLinkButton from "./EditLinkButton";
import Thumbnail from "./Thumbnail";

export default function LinkCard({ bookmark }: { bookmark: Bookmark }) {
  const { title, description, url, thumbnail } = bookmark;
  const hostname = new URL(url).hostname.replace(/^www\./, "");

  return (
    <div className="link-card relative h-full">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="card-hover flex h-full flex-col overflow-hidden rounded-[16px] bg-[var(--surface)]"
      >
        {thumbnail && <Thumbnail key={thumbnail} src={thumbnail} />}
        <div className="flex flex-1 flex-col gap-1.5 p-5">
          {/* 썸네일이 없으면 제목이 수정·삭제 버튼에 가리지 않도록 자리를 비워둔다 */}
          <h2
            className={`truncate text-[20px] leading-[1.4] font-bold ${
              thumbnail ? "" : "pr-14"
            }`}
          >
            {title}
          </h2>
          {description && <p className="line-clamp-2">{description}</p>}
          <div className="mt-auto flex pt-2">
            <span className="truncate rounded-[8px] bg-[var(--hover-bg)] px-2.5 py-1 text-[13px] leading-[1.4] font-bold text-[var(--accent-strong)]">
              {hostname}
            </span>
          </div>
        </div>
      </a>
      <div className="absolute top-3 right-3 flex gap-1.5">
        <EditLinkButton bookmark={bookmark} />
        <DeleteLinkButton bookmark={bookmark} />
      </div>
    </div>
  );
}
