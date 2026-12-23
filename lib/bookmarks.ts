export type Folder = {
  id: string;
  name: string;
};

export type Bookmark = {
  id: string;
  folderId: string;
  title: string;
  description: string;
  url: string;
  thumbnail?: string;
};

// TODO: 백엔드 연동 전까지 사용하는 목 데이터
export const folders: Folder[] = [
  { id: "dev", name: "개발" },
  { id: "design", name: "디자인" },
  { id: "reading", name: "읽을거리" },
  { id: "tools", name: "도구" },
];

export const bookmarks: Bookmark[] = [
  {
    id: "1",
    folderId: "dev",
    title: "Next.js 공식 문서",
    description: "App Router와 서버 컴포넌트를 다루는 Next.js 공식 가이드",
    url: "https://nextjs.org/docs",
  },
  {
    id: "2",
    folderId: "dev",
    title: "React 공식 문서",
    description: "컴포넌트, 상태, 훅을 예제와 함께 배우는 React 문서",
    url: "https://react.dev",
  },
  {
    id: "3",
    folderId: "dev",
    title: "MDN Web Docs",
    description: "HTML, CSS, JavaScript 웹 표준 레퍼런스",
    url: "https://developer.mozilla.org",
  },
  {
    id: "4",
    folderId: "design",
    title: "Tailwind CSS",
    description: "유틸리티 클래스 기반의 CSS 프레임워크",
    url: "https://tailwindcss.com",
  },
  {
    id: "5",
    folderId: "design",
    title: "Figma",
    description: "브라우저에서 함께 작업하는 인터페이스 디자인 도구",
    url: "https://www.figma.com",
  },
  {
    id: "6",
    folderId: "reading",
    title: "web.dev",
    description: "웹 성능과 접근성, 최신 웹 기술에 관한 글 모음",
    url: "https://web.dev",
  },
  {
    id: "7",
    folderId: "tools",
    title: "GitHub",
    description: "코드 저장소와 협업을 위한 플랫폼",
    url: "https://github.com",
  },
];
