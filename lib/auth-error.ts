const SIGN_UP_ERROR_MESSAGES: Record<string, string> = {
  user_already_exists: "이미 가입된 이메일이에요.",
  email_exists: "이미 가입된 이메일이에요.",
  email_address_invalid: "사용할 수 없는 이메일 주소예요.",
  email_address_not_authorized: "인증 메일을 보낼 수 없는 이메일 주소예요.",
  over_email_send_rate_limit:
    "인증 메일을 너무 많이 요청했어요. 잠시 후 다시 시도해 주세요.",
  over_request_rate_limit: "요청이 너무 많아요. 잠시 후 다시 시도해 주세요.",
  signup_disabled: "지금은 회원가입을 할 수 없어요.",
  email_provider_disabled: "지금은 이메일로 회원가입을 할 수 없어요.",
};

type AuthError = { code?: string; message?: string };

function getWeakPasswordMessage({ code, message }: AuthError) {
  if (code !== "weak_password") return undefined;

  // "Password should be at least 6 characters."처럼 오면 필요한 길이를 알려준다
  const minLength = message?.match(/at least (\d+) characters/)?.[1];
  return minLength
    ? `비밀번호는 ${minLength}자 이상이어야 해요.`
    : "비밀번호가 너무 짧거나 단순해요. 더 안전하게 만들어 주세요.";
}

// Supabase의 회원가입 오류를 사용자에게 보여줄 한국어 메시지로 바꾼다
export function getSignUpErrorMessage({ code, message }: AuthError) {
  // 이메일 형식과 비밀번호 길이 초과가 같은 코드로 오므로 메시지로 구분한다
  if (code === "validation_failed") {
    return /password/i.test(message ?? "")
      ? "사용할 수 없는 비밀번호예요. 길이를 확인해 주세요."
      : "이메일 형식이 올바르지 않아요.";
  }

  const weakPasswordMessage = getWeakPasswordMessage({ code, message });
  if (weakPasswordMessage) return weakPasswordMessage;

  return (
    SIGN_UP_ERROR_MESSAGES[code ?? ""] ??
    "회원가입하지 못했어요. 잠시 후 다시 시도해 주세요."
  );
}

const SIGN_IN_ERROR_MESSAGES: Record<string, string> = {
  invalid_credentials: "이메일 또는 비밀번호가 올바르지 않아요.",
  validation_failed: "이메일 또는 비밀번호가 올바르지 않아요.",
  email_not_confirmed:
    "이메일 인증이 필요해요. 받은 메일의 링크를 눌러 주세요.",
  user_banned: "이용이 제한된 계정이에요.",
  over_request_rate_limit: "요청이 너무 많아요. 잠시 후 다시 시도해 주세요.",
  email_provider_disabled: "지금은 이메일로 로그인할 수 없어요.",
};

// Supabase의 로그인 오류를 사용자에게 보여줄 한국어 메시지로 바꾼다
export function getSignInErrorMessage({ code }: AuthError) {
  return (
    SIGN_IN_ERROR_MESSAGES[code ?? ""] ??
    "로그인하지 못했어요. 잠시 후 다시 시도해 주세요."
  );
}

const RESET_EMAIL_ERROR_MESSAGES: Record<string, string> = {
  validation_failed: "이메일 형식이 올바르지 않아요.",
  email_address_invalid: "사용할 수 없는 이메일 주소예요.",
  email_address_not_authorized: "메일을 보낼 수 없는 이메일 주소예요.",
  over_email_send_rate_limit:
    "메일을 너무 많이 요청했어요. 잠시 후 다시 시도해 주세요.",
  over_request_rate_limit: "요청이 너무 많아요. 잠시 후 다시 시도해 주세요.",
};

// 비밀번호 리셋 메일 발송 오류를 한국어 메시지로 바꾼다
export function getResetEmailErrorMessage({ code }: AuthError) {
  return (
    RESET_EMAIL_ERROR_MESSAGES[code ?? ""] ??
    "메일을 보내지 못했어요. 잠시 후 다시 시도해 주세요."
  );
}

const UPDATE_PASSWORD_ERROR_MESSAGES: Record<string, string> = {
  same_password: "기존과 다른 비밀번호를 입력해 주세요.",
  validation_failed: "사용할 수 없는 비밀번호예요. 길이를 확인해 주세요.",
  session_not_found: "링크가 만료됐어요. 비밀번호 찾기를 다시 해 주세요.",
  session_expired: "링크가 만료됐어요. 비밀번호 찾기를 다시 해 주세요.",
  reauthentication_needed:
    "다시 확인이 필요해요. 비밀번호 찾기를 다시 해 주세요.",
  over_request_rate_limit: "요청이 너무 많아요. 잠시 후 다시 시도해 주세요.",
};

// 비밀번호 변경 오류를 한국어 메시지로 바꾼다
export function getUpdatePasswordErrorMessage(error: AuthError) {
  return (
    getWeakPasswordMessage(error) ??
    UPDATE_PASSWORD_ERROR_MESSAGES[error.code ?? ""] ??
    "비밀번호를 바꾸지 못했어요. 잠시 후 다시 시도해 주세요."
  );
}
