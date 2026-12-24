"use server";

import { refresh } from "next/cache";
import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";

export async function createFolder(name: string) {
  const trimmedName = typeof name === "string" ? name.trim() : "";
  if (!trimmedName) throw new Error("폴더 이름이 비어 있습니다.");

  const supabase = createClient(await cookies());
  const { error } = await supabase
    .from("folders")
    .insert({ name: trimmedName });
  if (error) throw new Error(`폴더 추가 실패: ${error.message}`);

  // 사이드바가 새 폴더를 포함한 목록을 다시 불러오게 한다
  refresh();
}
