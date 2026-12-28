"use client";

import { useState } from "react";

export default function Thumbnail({ src }: { src: string }) {
  const [hasError, setHasError] = useState(false);
  if (hasError) return null;

  return (
    // 썸네일은 임의의 외부 도메인에서 오므로 허용 도메인이 필요한 next/image를 쓰지 않는다
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className="aspect-[1.91/1] w-full bg-[var(--bg)] object-cover"
    />
  );
}
