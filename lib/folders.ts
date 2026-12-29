import { io } from "next/cache";
import { cookies } from "next/headers";
import { cache } from "react";
import type { Folder } from "@/lib/bookmarks";
import { createClient } from "@/utils/supabase/server";

// folders 테이블의 폴더를 추가된 순서대로 불러온다. 한 요청 안에서는 한 번만 조회한다
export const getFolders = cache(async (): Promise<Folder[]> => {
  const cookieStore = await cookies();
  // 로그인한 상태에서는 Supabase 클라이언트가 만들어질 때부터 세션 만료를 확인하려고 현재 시각을 읽는다
  // 프리렌더링 중에 읽으면 오류가 나므로, 만들기 전에 실제 요청 때까지 미룬다
  await io();
  const supabase = createClient(cookieStore);
  const { data, error } = await supabase
    .from("folders")
    .select("id, name")
    .order("created_at")
    .order("id");
  if (error) throw new Error(`폴더 조회 실패: ${error.message}`);

  return data.map(({ id, name }) => ({ id: String(id), name }));
});
