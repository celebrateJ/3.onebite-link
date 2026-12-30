import Link from "next/link";

type Props = {
  message: string;
  href: string;
  label: string;
};

// 인증 관련 페이지를 서로 오가는 링크
export default function AuthLink({ message, href, label }: Props) {
  return (
    <p className="mt-5 text-center text-[13px] leading-[1.4] text-[var(--text-sub)]">
      {message}{" "}
      <Link
        href={href}
        className="text-link font-bold text-[var(--accent-strong)]"
      >
        {label}
      </Link>
    </p>
  );
}
