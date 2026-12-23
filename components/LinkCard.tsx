import type { Bookmark } from "@/lib/bookmarks";

export default function LinkCard({ bookmark }: { bookmark: Bookmark }) {
  const { title, description, url } = bookmark;
  const hostname = new URL(url).hostname.replace(/^www\./, "");

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-full flex-col gap-2 rounded-xl border border-foreground/10 p-4 transition-colors hover:border-foreground/30 hover:bg-foreground/5"
    >
      <h2 className="truncate font-semibold">{title}</h2>
      <p className="line-clamp-2 text-sm text-foreground/70">{description}</p>
      <p className="mt-auto truncate pt-2 text-xs text-foreground/60">{hostname}</p>
    </a>
  );
}
