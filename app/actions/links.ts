"use server";

import { refresh } from "next/cache";
import { cookies } from "next/headers";
import type { Bookmark } from "@/lib/bookmarks";
import { createClient } from "@/utils/supabase/server";

const isHttpUrl = (url: string) =>
  URL.canParse(url) && /^https?:$/.test(new URL(url).protocol);

export async function createLink({
  folderId,
  title,
  description,
  url,
  thumbnail,
}: Omit<Bookmark, "id">) {
  // 카드에서 그대로 링크로 쓰이므로 http(s) 주소만 저장한다
  if (!isHttpUrl(url)) throw new Error("올바르지 않은 링크 주소입니다.");
  if (!folderId) throw new Error("폴더가 선택되지 않았습니다.");

  const supabase = createClient(await cookies());
  const { error } = await supabase.from("links").insert({
    folder_id: folderId,
    title,
    description,
    url,
    thumbnail_url: thumbnail,
  });
  if (error) throw new Error(`링크 추가 실패: ${error.message}`);

  // 인덱스와 폴더 페이지가 새 링크를 포함한 목록을 다시 불러오게 한다
  refresh();
}
