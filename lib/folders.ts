import { cache } from "react";
import type { Folder } from "@/lib/bookmarks";
import { getCurrentUser } from "@/lib/current-user";

// 로그인된 사용자의 폴더를 추가된 순서대로 불러온다. 한 요청 안에서는 한 번만 조회한다
export const getFolders = cache(async (): Promise<Folder[]> => {
  const { supabase, userId } = await getCurrentUser();
  if (!userId) return [];

  const { data, error } = await supabase
    .from("folders")
    .select("id, name")
    .eq("user_id", userId)
    .order("created_at")
    .order("id");
  if (error) throw new Error(`폴더 조회 실패: ${error.message}`);

  return data.map(({ id, name }) => ({ id: String(id), name }));
});
