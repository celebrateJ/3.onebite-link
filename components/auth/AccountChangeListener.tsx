"use client";

import { useEffect, useRef } from "react";
import { createClient } from "@/utils/supabase/client";

// 다른 탭에서 계정을 바꾸거나 로그아웃하면, 이전 계정의 데이터가 남지 않도록 처음부터 다시 불러온다
export default function AccountChangeListener() {
  const userIdRef = useRef<string>(undefined);

  useEffect(() => {
    const { data } = createClient().auth.onAuthStateChange((_event, session) => {
      const prevUserId = userIdRef.current;
      userIdRef.current = session?.user.id;

      // 탭을 다시 열거나 토큰이 갱신될 때도 호출되므로 사용자가 달라졌을 때만 이동한다
      // 보고 있던 폴더는 새 계정에 없으므로 인덱스 페이지를 연다. 로그아웃 상태면 로그인 페이지로 넘어간다
      if (prevUserId && prevUserId !== userIdRef.current) {
        window.location.replace("/");
      }
    });

    return () => data.subscription.unsubscribe();
  }, []);

  return null;
}
