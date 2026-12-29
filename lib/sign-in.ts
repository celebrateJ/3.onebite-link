import { getSignInErrorMessage } from "@/lib/auth-error";
import { createClient } from "@/utils/supabase/client";

// 개발자도구에서 Supabase의 응답을 볼 수 있도록 브라우저에서 직접 요청한다
// 성공하면 세션이 쿠키에 저장되고, 실패하면 사용자에게 보여줄 메시지를 반환한다
export async function signIn(
  email: string,
  password: string,
): Promise<{ error?: string }> {
  const { error } = await createClient().auth.signInWithPassword({
    email: email.trim(),
    password,
  });

  return error ? { error: getSignInErrorMessage(error) } : {};
}
