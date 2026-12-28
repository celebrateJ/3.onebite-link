import { cookies } from "next/headers";
import type { Bookmark } from "@/lib/bookmarks";
import { createClient } from "@/utils/supabase/server";

// links 테이블의 링크를 최근에 추가된 순서대로 불러온다
export async function getLinks(): Promise<Bookmark[]> {
  const supabase = createClient(await cookies());
  const { data, error } = await supabase
    .from("links")
    .select("id, folder_id, title, description, url, thumbnail_url")
    .order("created_at", { ascending: false })
    .order("id", { ascending: false });
  if (error) throw new Error(`링크 조회 실패: ${error.message}`);

  return data.map((link) => ({
    id: String(link.id),
    // 폴더가 삭제된 링크는 folder_id가 비어 있다
    folderId: link.folder_id === null ? undefined : String(link.folder_id),
    title: link.title ?? link.url,
    description: link.description ?? "",
    url: link.url,
    thumbnail: link.thumbnail_url ?? undefined,
  }));
}
