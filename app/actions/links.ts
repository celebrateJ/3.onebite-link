"use server";

import { refresh } from "next/cache";
import { cookies } from "next/headers";
import type { Bookmark } from "@/lib/bookmarks";
import { createClient } from "@/utils/supabase/server";

const isHttpUrl = (url: string) =>
  URL.canParse(url) && /^https?:$/.test(new URL(url).protocol);

// 입력값을 확인하고 links 테이블의 컬럼에 맞게 바꾼다
function toLinkRow({
  folderId,
  title,
  description,
  url,
  thumbnail,
}: Omit<Bookmark, "id">) {
  // 카드에서 그대로 링크로 쓰이므로 http(s) 주소만 저장한다
  if (!isHttpUrl(url)) throw new Error("올바르지 않은 링크 주소입니다.");
  if (!folderId) throw new Error("폴더가 선택되지 않았습니다.");

  return {
    folder_id: folderId,
    title,
    description,
    url,
    // undefined는 요청에서 빠져 이전 썸네일이 남으므로 null로 비운다
    thumbnail_url: thumbnail ?? null,
  };
}

export async function createLink(link: Omit<Bookmark, "id">) {
  const row = toLinkRow(link);

  const supabase = createClient(await cookies());
  const { error } = await supabase.from("links").insert(row);
  if (error) throw new Error(`링크 추가 실패: ${error.message}`);

  // 인덱스와 폴더 페이지가 새 링크를 포함한 목록을 다시 불러오게 한다
  refresh();
}

export async function updateLink(id: string, link: Omit<Bookmark, "id">) {
  const row = toLinkRow(link);

  const supabase = createClient(await cookies());
  // 없는 링크라면 single()이 오류를 돌려준다
  const { error } = await supabase
    .from("links")
    .update(row)
    .eq("id", id)
    .select("id")
    .single();
  if (error) throw new Error(`링크 수정 실패: ${error.message}`);

  // 인덱스와 폴더 페이지가 바뀐 정보를 다시 불러오게 한다
  refresh();
}

export async function deleteLink(id: string) {
  const supabase = createClient(await cookies());
  const { error } = await supabase.from("links").delete().eq("id", id);
  if (error) throw new Error(`링크 삭제 실패: ${error.message}`);

  // 인덱스와 폴더 페이지가 삭제된 링크를 뺀 목록을 다시 불러오게 한다
  refresh();
}
