import {
  getResetEmailErrorMessage,
  getUpdatePasswordErrorMessage,
} from "@/lib/auth-error";
import { createClient } from "@/utils/supabase/client";

// 비밀번호를 재설정할 수 있는 링크를 이메일로 보낸다
export async function sendResetEmail(
  email: string,
): Promise<{ error?: string }> {
  const { error } = await createClient().auth.resetPasswordForEmail(
    email.trim(),
    { redirectTo: `${window.location.origin}/auth/callback` },
  );

  return error ? { error: getResetEmailErrorMessage(error) } : {};
}

// 로그인된 사용자의 비밀번호를 바꾼다. 리셋 링크를 누르면 로그인된 상태가 된다
export async function updatePassword(
  password: string,
): Promise<{ error?: string }> {
  const { error } = await createClient().auth.updateUser({ password });

  return error ? { error: getUpdatePasswordErrorMessage(error) } : {};
}
