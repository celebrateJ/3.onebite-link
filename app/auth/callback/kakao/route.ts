import type { NextRequest } from "next/server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";

// 카카오에서 로그인을 마치면 도착하는 곳. 주소의 코드를 로그인 세션으로 바꾼다
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const code = searchParams.get("code");

  if (code) {
    const supabase = createClient(await cookies());
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) redirect("/");
  }

  // 사용자가 직접 취소한 경우. Supabase가 거부한 경우에는 error_code가 함께 온다
  const isCanceled =
    searchParams.get("error") === "access_denied" &&
    !searchParams.has("error_code");

  redirect(isCanceled ? "/login" : "/login?error=kakao");
}
