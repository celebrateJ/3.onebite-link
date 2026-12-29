import { getSignUpErrorMessage } from "@/lib/auth-error";
import { createClient } from "@/utils/supabase/client";

// 개발자도구에서 Supabase의 응답을 볼 수 있도록 브라우저에서 직접 요청한다
// 실패하면 사용자에게 보여줄 메시지를 반환한다
export async function signUp(
  email: string,
  password: string,
): Promise<{ error?: string }> {
  const { data, error } = await createClient().auth.signUp({
    email: email.trim(),
    password,
  });
  if (error) return { error: getSignUpErrorMessage(error) };

  // 이메일 인증이 켜져 있으면 이미 가입된 이메일이어도 오류 없이 identities만 비어서 온다
  if (data.user?.identities?.length === 0) {
    return { error: getSignUpErrorMessage({ code: "user_already_exists" }) };
  }

  return {};
}
