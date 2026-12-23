import type { OpenGraph } from "./parse-open-graph";

const DEFAULT_ERROR = "링크를 저장하지 못했어요. 잠시 후 다시 시도해 주세요.";

// 사용자에게 그대로 보여줄 수 있는 오류
class LinkError extends Error {}

export const getLinkErrorMessage = (error: unknown) =>
  error instanceof LinkError ? error.message : DEFAULT_ERROR;

// 브라우저에서 오픈 그래프 API를 호출한다
export async function fetchOpenGraph(url: string): Promise<OpenGraph> {
  const response = await fetch(`/api/og?${new URLSearchParams({ url })}`);
  if (response.ok) return response.json();

  // 주소는 올바르지만 페이지가 정보를 주지 않으면 도메인을 제목으로 저장한다
  if (response.status === 502) {
    return { title: new URL(url).hostname, description: "", url };
  }

  const { error } = await response.json();
  throw new LinkError(error);
}
