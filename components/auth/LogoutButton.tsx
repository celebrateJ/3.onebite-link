"use client";

import { useState } from "react";
import { createClient } from "@/utils/supabase/client";

export default function LogoutButton() {
  const [isPending, setIsPending] = useState(false);

  const handleClick = async () => {
    setIsPending(true);
    // 이 브라우저에서만 로그아웃한다. 서버 요청이 실패해도 브라우저의 세션은 항상 지워진다
    await createClient().auth.signOut({ scope: "local" });
    // 브라우저에 남아 있는 폴더와 링크 화면까지 비우기 위해 페이지를 새로 불러온다
    window.location.replace("/login");
  };

  return (
    <div className="sidebar-item shrink-0">
      <button
        type="button"
        onClick={handleClick}
        disabled={isPending}
        className="sidebar-link w-full cursor-pointer rounded-[12px] px-3.5 py-2.5 text-left text-[14px] leading-[1.4] font-bold text-[var(--text-sub)] disabled:cursor-not-allowed"
      >
        {isPending ? "로그아웃하는 중…" : "로그아웃"}
      </button>
    </div>
  );
}
