import { useSyncExternalStore } from "react";

const STORAGE_KEY = "pomodoro-minutes";

export const DEFAULT_MINUTES = 25;
export const MIN_MINUTES = 1;
export const MAX_MINUTES = 60;

export function isValidMinutes(value: number) {
  return Number.isInteger(value) && value >= MIN_MINUTES && value <= MAX_MINUTES;
}

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  // 다른 탭에서 변경된 값도 반영
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function getSnapshot() {
  try {
    const stored = Number(localStorage.getItem(STORAGE_KEY));
    return isValidMinutes(stored) ? stored : DEFAULT_MINUTES;
  } catch {
    return DEFAULT_MINUTES;
  }
}

function getServerSnapshot() {
  return DEFAULT_MINUTES;
}

export function saveTimerMinutes(minutes: number) {
  if (!isValidMinutes(minutes)) return;
  localStorage.setItem(STORAGE_KEY, String(minutes));
  listeners.forEach((listener) => listener());
}

/** 로컬스토리지에 저장된 타이머 시간(분)을 구독한다. 서버 렌더링 시에는 기본값(25분)을 사용한다. */
export function useTimerMinutes() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
