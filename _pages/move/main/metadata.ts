import type { Metadata } from 'next';

const SITE_NAME = 'Poke MuMu';

const title = '기술';

const description =
  '포켓몬 기술 정보 모음입니다. 모든 기술 목록에서 기술을 찾아볼 수 있습니다.';

const url = '/move';

// 라우트 page.tsx가 내보낸다
const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: SITE_NAME,
    locale: 'ko_KR',
    type: 'website',
  },
  twitter: { card: 'summary', title, description },
};

export { metadata };
