import { io } from "next/cache";
import { cookies } from "next/headers";
import type { Bookmark } from "@/lib/bookmarks";
import { createClient } from "@/utils/supabase/server";

// links 테이블의 링크를 최근에 추가된 순서대로 불러온다
export async function getLinks(): Promise<Bookmark[]> {
  const cookieStore = await cookies();
  // 로그인한 상태에서는 Supabase 클라이언트가 만들어질 때부터 세션 만료를 확인하려고 현재 시각을 읽는다
  // 프리렌더링 중에 읽으면 오류가 나므로, 만들기 전에 실제 요청 때까지 미룬다
  await io();
  const supabase = createClient(cookieStore);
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
