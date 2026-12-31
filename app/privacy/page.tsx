import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

const SERVICE_NAME = "한입 링크";
const OPERATOR_NAME = "celebrateJ";
const CONTACT_EMAIL = "wjddmsgpp@gmail.com";
// 내용을 바꿀 때는 시행 7일 전에 미리 알리고 이 날짜도 함께 수정한다
const EFFECTIVE_DATE = "2026-12-31";

export const metadata: Metadata = {
  title: "개인정보 처리방침",
  description: `${SERVICE_NAME}의 개인정보 처리방침을 안내합니다.`,
};

const sections: { title: string; content: ReactNode }[] = [
  {
    title: "개인정보의 처리 목적",
    content: (
      <>
        <p>
          {SERVICE_NAME}는 다음의 목적으로만 개인정보를 처리합니다. 목적이
          바뀌면 「개인정보 보호법」 제18조에 따라 별도의 동의를 받는 등 필요한
          조치를 합니다.
        </p>
        <List
          items={[
            <>
              <strong>회원 가입 및 관리</strong>: 가입 의사 확인, 본인
              식별·인증, 비밀번호 재설정, 부정 이용 방지
            </>,
            <>
              <strong>서비스 제공</strong>: 회원이 추가한 폴더와 링크의
              저장·조회·수정·삭제
            </>,
            <>
              <strong>고충 처리</strong>: 문의 사항 확인, 처리 결과 안내
            </>,
          ]}
        />
      </>
    ),
  },
  {
    title: "처리하는 개인정보의 항목",
    content: (
      <>
        <p>
          「개인정보 보호법」 제15조제1항제4호(계약의 체결·이행)에 따라 다음의
          개인정보를 처리합니다.
        </p>
        <Table
          head={["구분", "항목"]}
          rows={[
            [
              "이메일 회원가입",
              "이메일 주소, 비밀번호(단방향 암호화하여 저장)",
            ],
            [
              "카카오 로그인",
              "카카오 회원번호, 이메일 주소, 이름(닉네임), 프로필 이미지 주소 (카카오로부터 제공받음)",
            ],
            [
              "서비스 이용",
              "폴더 이름, 저장한 링크의 주소·제목·설명·썸네일 주소",
            ],
            ["자동 수집", "IP 주소, 쿠키, 접속 로그, 브라우저 및 기기 정보"],
          ]}
        />
      </>
    ),
  },
  {
    title: "개인정보의 처리 및 보유 기간",
    content: (
      <>
        <Table
          head={["처리 목적", "보유 기간"]}
          rows={[
            ["회원 가입 및 관리", "회원 탈퇴 시까지"],
            ["서비스 제공", "회원이 직접 삭제하거나 탈퇴할 때까지"],
            ["고충 처리", "문의 처리 완료 시까지"],
          ]}
        />
        <p>
          다만 관계 법령 위반에 따른 수사·조사가 진행 중이거나 법령에 따른 보존
          의무가 있으면 해당 기간이 끝날 때까지 보유합니다.
        </p>
      </>
    ),
  },
  {
    title: "개인정보의 파기 절차 및 방법",
    content: (
      <>
        <p>
          보유 기간이 지나거나 처리 목적을 달성한 개인정보는 지체 없이
          파기합니다.
        </p>
        <List
          items={[
            <>
              <strong>파기 절차</strong>: <ContactLink />로 회원 탈퇴를 요청하면
              본인 확인을 거쳐 계정과 저장된 폴더, 링크를 파기
            </>,
            <>
              <strong>파기 방법</strong>: 전자적 파일을 복구할 수 없는 방법으로
              영구 삭제
            </>,
          ]}
        />
      </>
    ),
  },
  {
    title: "개인정보 처리업무의 위탁",
    content: (
      <>
        <p>
          서비스 운영을 위해 다음과 같이 개인정보 처리업무를 위탁하며, 수탁업체가
          개인정보를 안전하게 처리하도록 「개인정보 보호법」 제26조에 따라
          관리·감독합니다.
        </p>
        <Table
          head={["수탁업체", "위탁 업무", "처리 지역", "보유 기간"]}
          rows={[
            [
              "Supabase Inc.",
              "회원 인증, 인증 메일 발송, 데이터베이스 운영",
              "대한민국(서울 리전)",
              "회원 탈퇴 또는 위탁계약 종료 시까지",
            ],
            [
              "Vercel Inc.",
              "웹 서비스 호스팅",
              "대한민국(서울 리전)",
              "위탁계약 종료 시까지",
            ],
          ]}
        />
      </>
    ),
  },
  {
    title: "정보주체의 권리·의무 및 행사방법",
    content: (
      <>
        <p>정보주체는 언제든지 다음의 권리를 행사할 수 있습니다.</p>
        <List
          items={[
            "개인정보 열람 요구",
            "개인정보 정정·삭제 요구",
            "개인정보 처리정지 요구",
            "동의 철회 및 회원 탈퇴",
          ]}
        />
        <p>
          <ContactLink />로 요청하면 본인 확인을 거쳐 지체 없이 조치합니다.
          법정대리인이나 위임을 받은 대리인을 통해서도 요청할 수 있습니다.
        </p>
      </>
    ),
  },
  {
    title: "개인정보의 안전성 확보 조치",
    content: (
      <List
        items={[
          <>
            <strong>기술적 조치</strong>: 비밀번호 단방향 암호화, HTTPS 통신
            암호화, 본인의 데이터에만 접근하도록 행 수준 보안(RLS) 적용
          </>,
          <>
            <strong>관리적 조치</strong>: 개인정보에 접근할 수 있는 담당자
            최소화
          </>,
          <>
            <strong>물리적 조치</strong>: 보안 인증(SOC 2)을 받은 클라우드 업체의
            인프라 이용
          </>,
        ]}
      />
    ),
  },
  {
    title: "개인정보 자동 수집 장치의 설치·운영 및 거부",
    content: (
      <>
        <p>
          {SERVICE_NAME}는 로그인 상태를 유지하기 위해서만 쿠키를 사용합니다.
          광고나 이용 분석을 위한 쿠키는 사용하지 않습니다.
        </p>
        <List
          items={[
            <>
              <strong>거부 방법</strong>: 웹브라우저 설정의 개인정보 보호 메뉴에서
              쿠키 저장을 거부할 수 있습니다. 거부하면 로그인이 필요한 기능을
              이용할 수 없습니다.
            </>,
            <>
              <strong>외부 이미지</strong>: 저장한 링크의 썸네일은 원본
              사이트에서 직접 불러오므로, 해당 사이트에 IP 주소와 브라우저 정보가
              전달될 수 있습니다.
            </>,
          ]}
        />
      </>
    ),
  },
  {
    title: "개인정보 보호책임자",
    content: (
      <>
        <p>
          개인정보 처리에 관한 문의, 불만 처리, 피해 구제는 아래 책임자에게
          연락해 주세요.
        </p>
        <List
          items={[
            <>
              <strong>개인정보 보호책임자</strong>: {OPERATOR_NAME}
            </>,
            <>
              <strong>연락처</strong>: <ContactLink />
            </>,
          ]}
        />
      </>
    ),
  },
  {
    title: "권익침해 구제방법",
    content: (
      <>
        <p>
          개인정보 침해에 대한 분쟁 해결이나 상담은 아래 기관에 신청할 수
          있습니다.
        </p>
        <List
          items={[
            <>
              개인정보분쟁조정위원회: 1833-6972 (
              <TextLink href="https://www.kopico.go.kr">
                www.kopico.go.kr
              </TextLink>
              )
            </>,
            <>
              개인정보침해신고센터: 국번 없이 118 (
              <TextLink href="https://privacy.kisa.or.kr">
                privacy.kisa.or.kr
              </TextLink>
              )
            </>,
            <>
              대검찰청: 국번 없이 1301 (
              <TextLink href="https://www.spo.go.kr">www.spo.go.kr</TextLink>)
            </>,
            <>
              경찰청: 국번 없이 182 (
              <TextLink href="https://ecrm.police.go.kr">
                ecrm.police.go.kr
              </TextLink>
              )
            </>,
          ]}
        />
      </>
    ),
  },
  {
    title: "개인정보 처리방침의 변경",
    content: (
      <p>
        이 개인정보 처리방침은 {EFFECTIVE_DATE}부터 적용됩니다. 내용이 바뀌면
        시행 7일 전부터 이 페이지에서 알립니다.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-[680px] flex-1 px-5 pt-9 pb-16">
      <Link
        href="/"
        className="text-link text-[20px] font-bold text-[var(--accent-strong)]"
      >
        {SERVICE_NAME}
      </Link>
      <h1 className="mt-7 text-[26px] leading-[1.3] font-bold">
        개인정보 처리방침
      </h1>
      <p className="mt-2 text-[13px] leading-[1.4]">
        시행일: <time dateTime={EFFECTIVE_DATE}>{EFFECTIVE_DATE}</time>
      </p>
      <p className="mt-7">
        {SERVICE_NAME}는 「개인정보 보호법」 제30조에 따라 정보주체의 개인정보를
        보호하고, 이와 관련한 고충을 신속하게 처리하기 위해 다음과 같이 개인정보
        처리방침을 수립·공개합니다.
      </p>

      <nav
        aria-label="목차"
        className="mt-7 rounded-[16px] bg-[var(--surface)] p-5 shadow-[var(--shadow-card)]"
      >
        <ol className="list-decimal space-y-1 pl-6 text-[14px]">
          {sections.map(({ title }, index) => (
            <li key={title}>
              <a
                href={`#section-${index + 1}`}
                className="text-link font-bold text-[var(--accent-strong)]"
              >
                {title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {sections.map(({ title, content }, index) => (
        <section
          key={title}
          id={`section-${index + 1}`}
          className="mt-9 scroll-mt-5"
        >
          <h2 className="text-[20px] leading-[1.4] font-bold">
            {index + 1}. {title}
          </h2>
          <div className="mt-3.5 space-y-3.5">{content}</div>
        </section>
      ))}
    </main>
  );
}

function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc space-y-2 pl-6">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto rounded-[16px] bg-[var(--surface)] shadow-[var(--shadow-card)]">
      <table
        className={`w-full text-left text-[14px] ${head.length > 2 ? "min-w-[560px]" : ""}`}
      >
        <thead className="bg-[var(--hover-bg)]">
          <tr>
            {head.map((label) => (
              <th key={label} scope="col" className="px-4 py-3 font-bold">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-t border-[var(--border)]">
              {row.map((cell, index) => (
                <td key={head[index]} className="px-4 py-3 align-top">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-link font-bold text-[var(--accent-strong)]"
    >
      {children}
    </a>
  );
}

function ContactLink() {
  return (
    <a
      href={`mailto:${CONTACT_EMAIL}`}
      className="text-link font-bold break-all text-[var(--accent-strong)]"
    >
      {CONTACT_EMAIL}
    </a>
  );
}
