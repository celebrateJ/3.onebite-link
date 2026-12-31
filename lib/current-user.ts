import { io } from "next/cache";
import { cookies } from "next/headers";
import { cache } from "react";
import { createClient } from "@/utils/supabase/server";

// 데이터를 조회할 Supabase 클라이언트와 로그인된 사용자의 아이디. 한 요청 안에서는 한 번만 확인한다
export const getCurrentUser = cache(async () => {
  const cookieStore = await cookies();
  // 로그인한 상태에서는 Supabase 클라이언트가 만들어질 때부터 세션 만료를 확인하려고 현재 시각을 읽는다
  // 프리렌더링 중에 읽으면 오류가 나므로, 만들기 전에 실제 요청 때까지 미룬다
  await io();
  const supabase = createClient(cookieStore);
  // 쿠키의 값을 그대로 믿지 않고 서명까지 확인한다
  const { data, error } = await supabase.auth.getClaims();
  if (error) throw new Error(`사용자 확인 실패: ${error.message}`);

  return { supabase, userId: data?.claims.sub };
});
