import type { NextRequest } from "next/server";
import { getOpenGraph, InvalidUrlError } from "@/lib/open-graph";

// GET /api/og?url=... : 링크의 제목, 설명, 썸네일, 주소를 추출한다
export async function GET(request: NextRequest) {
  const url = request.nextUrl.searchParams.get("url") ?? "";

  try {
    return Response.json(await getOpenGraph(url));
  } catch (error) {
    if (error instanceof InvalidUrlError) {
      return Response.json({ error: error.message }, { status: 400 });
    }
    return Response.json(
      { error: "페이지 정보를 가져오지 못했어요." },
      { status: 502 },
    );
  }
}
