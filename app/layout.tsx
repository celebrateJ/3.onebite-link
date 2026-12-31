import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "한입 링크", template: "%s | 한입 링크" },
  description: "링크를 폴더별로 모아 보는 북마크 서비스",
  // title과 description을 비워 두면 각 페이지의 값으로 채워진다
  // 페이지에서 openGraph를 따로 선언하면 이 설정 전체가 덮어써지므로 주의할 것
  openGraph: {
    type: "website",
    siteName: "한입 링크",
    locale: "ko_KR",
    images: {
      url: "/thumbnail.png",
      width: 2400,
      height: 1260,
      alt: "한입 링크 - 쌓아두기만 했던 링크를, 폴더로 깔끔하게 정리하세요.",
    },
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
