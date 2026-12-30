import Image from "next/image";

type Props = {
  disabled?: boolean;
  onClick: () => void;
};

export default function KakaoLoginButton({ disabled, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="button-image-hover cursor-pointer overflow-hidden rounded-[12px] disabled:cursor-not-allowed disabled:opacity-50"
    >
      <Image
        src="/kakao_login_large_wide.png"
        alt="카카오 로그인"
        width={600}
        height={90}
        sizes="360px"
        loading="eager"
        className="h-auto w-full"
      />
    </button>
  );
}
