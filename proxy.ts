import { type NextRequest, NextResponse } from "next/server";
import { updateSession } from "@/utils/supabase/middleware";

// 로그인하지 않아도 접근할 수 있는 경로. 여기에 없는 페이지는 모두 로그인이 필요하다
const PUBLIC_PATHS = [
  "/login",
  "/signup",
  "/forgot-password",
  "/privacy",
  "/auth/callback",
  "/auth/callback/kakao",
];

export async function proxy(request: NextRequest) {
  const { response, isLoggedIn } = await updateSession(request);
  const { pathname } = request.nextUrl;

  if (
    isLoggedIn ||
    PUBLIC_PATHS.includes(pathname) ||
    pathname.startsWith("/api/")
  ) {
    return response;
  }

  // 303은 서버 액션 같은 POST 요청도 로그인 페이지를 여는 GET 요청으로 바꾼다
  const redirectResponse = NextResponse.redirect(
    new URL("/login", request.url),
    303,
  );
  // 만료된 세션을 지우는 쿠키가 있으면 함께 전달한다
  response.cookies
    .getAll()
    .forEach((cookie) => redirectResponse.cookies.set(cookie));
  redirectResponse.headers.set("Cache-Control", "private, no-store");

  return redirectResponse;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
    // 위에서 이미지 확장자를 제외하므로, /folder/1.png 같은 주소로 우회하지 못하게 한다
    "/folder/:path*",
  ],
};
