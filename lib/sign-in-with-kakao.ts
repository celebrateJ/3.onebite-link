import { getSignInErrorMessage } from "@/lib/auth-error";
import { createClient } from "@/utils/supabase/client";

// 카카오 로그인 페이지로 이동한다. 로그인을 마치면 redirectTo 주소로 돌아온다
export async function signInWithKakao(): Promise<{ error?: string }> {
  const { error } = await createClient().auth.signInWithOAuth({
    provider: "kakao",
    options: { redirectTo: `${window.location.origin}/auth/callback/kakao` },
  });

  return error ? { error: getSignInErrorMessage(error) } : {};
}
