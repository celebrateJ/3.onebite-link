"use client";

import { useCallback, useRef, useState } from "react";

// 로그인과 회원가입 폼이 함께 쓰는 제출 상태와 오류 토스트
export function useAuthSubmit() {
  const [isPending, setIsPending] = useState(false);
  // 상태는 다시 렌더링된 뒤에야 바뀌므로, 그 전의 연속 클릭까지 막으려면 ref가 필요하다
  const isSubmittingRef = useRef(false);
  // 같은 메시지가 이어져도 토스트가 새로 뜨도록 id를 함께 둔다
  const [toast, setToast] = useState<{ id: number; message: string }>();

  const closeToast = useCallback(() => setToast(undefined), []);
  const showToast = (message: string) =>
    setToast((prev) => ({ id: (prev?.id ?? 0) + 1, message }));

  // 요청에 성공했는지를 반환하고, 실패하면 토스트를 띄운다
  const submit = async (request: () => Promise<{ error?: string }>) => {
    if (isSubmittingRef.current) return false;

    isSubmittingRef.current = true;
    setIsPending(true);
    closeToast();
    try {
      const { error } = await request();
      if (error) showToast(error);
      return !error;
    } catch {
      showToast("요청을 처리하지 못했어요. 잠시 후 다시 시도해 주세요.");
      return false;
    } finally {
      isSubmittingRef.current = false;
      setIsPending(false);
    }
  };

  return { isPending, toast, showToast, closeToast, submit };
}
