export type OpenGraph = {
  title: string;
  description: string;
  thumbnail?: string;
  url: string;
};

const NAMED_ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};

function decodeEntities(text: string) {
  return text.replace(
    /&(?:#x([0-9a-f]{1,6})|#(\d{1,7})|([a-z]{2,6}));/gi,
    (match, hex, decimal, name) => {
      if (name) return NAMED_ENTITIES[name.toLowerCase()] ?? match;

      const code = hex ? parseInt(hex, 16) : Number(decimal);
      return code <= 0x10ffff ? String.fromCodePoint(code) : match;
    },
  );
}

const cleanText = (text = "") =>
  decodeEntities(text).replace(/\s+/g, " ").trim();

// <meta property|name="..." content="..."> 를 이름별로 모은다. 같은 이름은 첫 값을 쓴다
function collectMeta(html: string) {
  const meta = new Map<string, string>();
  // 비정상적인 HTML에서 검색이 오래 걸리지 않도록 길이를 제한한다
  const tags =
    html.match(
      /<meta\s(?:[^<>"']|"[^"]{0,2000}"|'[^']{0,2000}'){0,1000}>/gi,
    ) ?? [];

  for (const tag of tags) {
    const attributes: Record<string, string> = {};
    for (const [, name, double, single, bare] of tag.matchAll(
      /([a-z:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/gi,
    )) {
      attributes[name.toLowerCase()] ??= double ?? single ?? bare;
    }

    const key = (attributes.property ?? attributes.name)?.toLowerCase();
    const content = cleanText(attributes.content);
    if (key && content && !meta.has(key)) meta.set(key, content);
  }

  return meta;
}

function toHttpUrl(value: string | undefined, base: string) {
  if (!value || !URL.canParse(value, base)) return undefined;

  const url = new URL(value, base);
  return url.protocol === "http:" || url.protocol === "https:"
    ? url.href
    : undefined;
}

type Options = {
  // 사용자가 저장하려는 주소
  url: string;
  // 리다이렉트를 거친 실제 페이지 주소. 상대 경로 썸네일의 기준이 된다
  pageUrl: string;
};

export function parseOpenGraph(
  html: string,
  { url, pageUrl }: Options,
): OpenGraph {
  const meta = collectMeta(html);
  const pageTitle = cleanText(html.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1]);

  return {
    title:
      meta.get("og:title") ||
      meta.get("twitter:title") ||
      pageTitle ||
      new URL(url).hostname,
    description:
      meta.get("og:description") ??
      meta.get("twitter:description") ??
      meta.get("description") ??
      "",
    thumbnail: toHttpUrl(
      meta.get("og:image") ??
        meta.get("og:image:url") ??
        meta.get("twitter:image"),
      pageUrl,
    ),
    url,
  };
}
