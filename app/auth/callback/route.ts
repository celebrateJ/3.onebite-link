import type { NextRequest } from "next/server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";

// 메일의 비밀번호 리셋 링크를 누르면 도착하는 곳. 링크의 코드를 로그인 세션으로 바꾼다
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");

  if (code) {
    const supabase = createClient(await cookies());
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) redirect("/reset-password");
  }

  // 만료됐거나 이미 사용한 링크, 또는 메일을 요청하지 않은 브라우저에서 연 링크
  redirect("/forgot-password?error=invalid-link");
}
