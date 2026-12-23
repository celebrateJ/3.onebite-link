import { lookup } from "node:dns/promises";
import { BlockList, isIP } from "node:net";
import { parseOpenGraph } from "./parse-open-graph";

const TIMEOUT_MS = 8000;
const MAX_REDIRECTS = 5;
const MAX_HTML_BYTES = 2 * 1024 * 1024;

// 사용할 수 없는 주소. 이 외의 오류는 페이지를 읽지 못한 것으로 본다
export class InvalidUrlError extends Error {}

// 서버를 통해 내부망에 접근하지 못하도록 공인 IP가 아닌 대역을 막는다 (SSRF 방지)
const blockedAddresses = new BlockList();

for (const [network, prefix] of [
  ["0.0.0.0", 8],
  ["10.0.0.0", 8],
  ["100.64.0.0", 10],
  ["127.0.0.0", 8],
  ["169.254.0.0", 16],
  ["172.16.0.0", 12],
  ["192.0.0.0", 24],
  ["192.168.0.0", 16],
  ["198.18.0.0", 15],
  ["224.0.0.0", 3],
] as const) {
  blockedAddresses.addSubnet(network, prefix, "ipv4");
}

for (const [network, prefix] of [
  ["::", 127],
  ["64:ff9b::", 96],
  ["2002::", 16],
  ["fc00::", 7],
  ["fe80::", 10],
  ["ff00::", 8],
] as const) {
  blockedAddresses.addSubnet(network, prefix, "ipv6");
}

async function assertPublicUrl(url: URL) {
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new InvalidUrlError("http 또는 https 주소만 사용할 수 있어요.");
  }

  const hostname = url.hostname.replace(/^\[|\]$/g, "");
  const addresses = isIP(hostname)
    ? [{ address: hostname, family: isIP(hostname) }]
    : await lookup(hostname, { all: true }).catch(() => {
        throw new InvalidUrlError("존재하지 않는 주소예요.");
      });

  const isBlocked = addresses.some(({ address, family }) =>
    blockedAddresses.check(address, family === 6 ? "ipv6" : "ipv4"),
  );
  if (isBlocked) throw new InvalidUrlError("접근할 수 없는 주소예요.");
}

// 리다이렉트로 내부망에 들어가지 못하도록 이동할 때마다 주소를 다시 검사한다
async function fetchPage(startUrl: URL, signal: AbortSignal) {
  let url = startUrl;

  for (let i = 0; i <= MAX_REDIRECTS; i++) {
    await assertPublicUrl(url);

    const response = await fetch(url, {
      cache: "no-store",
      redirect: "manual",
      signal,
      headers: {
        accept: "text/html,application/xhtml+xml",
        "accept-language": "ko,en;q=0.8",
        "user-agent": "Mozilla/5.0 (compatible; LinkPreviewBot/1.0)",
      },
    });

    const location = response.headers.get("location");
    if (response.status < 300 || response.status >= 400 || !location) {
      return { response, pageUrl: url.href };
    }

    await response.body?.cancel();
    url = new URL(location, url);
  }

  throw new Error("리다이렉트가 너무 많습니다.");
}

async function readHtml(response: Response) {
  const contentType = response.headers.get("content-type") ?? "";
  if (!response.ok || !/html/i.test(contentType) || !response.body) {
    await response.body?.cancel();
    throw new Error("HTML 페이지를 읽지 못했습니다.");
  }

  const chunks: Uint8Array[] = [];
  let size = 0;
  const reader = response.body.getReader();
  while (size < MAX_HTML_BYTES) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    size += value.length;
  }
  await reader.cancel();

  const bytes = Buffer.concat(chunks);
  // EUC-KR 등 UTF-8이 아닌 페이지는 헤더나 meta 태그에 적힌 인코딩으로 읽는다
  const charset =
    contentType.match(/charset=["']?([\w-]+)/i)?.[1] ??
    bytes
      .toString("latin1", 0, 4096)
      .match(/<meta[^>]+charset=["']?([\w-]+)/i)?.[1];

  try {
    return new TextDecoder(charset).decode(bytes);
  } catch {
    return new TextDecoder().decode(bytes);
  }
}

export async function getOpenGraph(input: string) {
  if (!URL.canParse(input)) {
    throw new InvalidUrlError("올바른 주소를 입력해 주세요.");
  }

  const url = new URL(input);
  const { response, pageUrl } = await fetchPage(
    url,
    AbortSignal.timeout(TIMEOUT_MS),
  );
  const html = await readHtml(response);

  return parseOpenGraph(html, { url: url.href, pageUrl });
}
